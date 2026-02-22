const getConfessionPipeline=(matchStage, sortType = 'new')=>{
     const pipeline = [
            { $match: matchStage },
            {
                $lookup: {
                    from: 'users', // the collection name in MongoDB
                    localField: 'userId',
                    foreignField: '_id',
                    as: 'userData'
                }
            },
            {
                $unwind: '$userData'
            },
            {
                $lookup: {
                    from: 'categories',
                    localField: 'CategoryId',
                    foreignField: '_id',
                    as: 'categoryData'
                }
            },
            { $unwind: { path: '$categoryData', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: 'votes',
                    localField: '_id',
                    foreignField: 'confessionId',
                    as: 'votes'
                }
            },
            { $addFields: {
                upvotes: { $size: { $filter: { input: '$votes', as: 'v', cond: { $eq: ['$$v.value', 1] } } } },
                downvotes: { $size: { $filter: { input: '$votes', as: 'v', cond: { $eq: ['$$v.value', -1] } } } },
                score: { $subtract: [
                    { $size: { $filter: { input: '$votes', as: 'v', cond: { $eq: ['$$v.value', 1] } } } },
                    { $size: { $filter: { input: '$votes', as: 'v', cond: { $eq: ['$$v.value', -1] } } } }
                ] }
            }},
            {
                $lookup: {
                    from: 'comments',
                    localField: '_id',
                    foreignField: 'confessionId',
                    as: 'comments'
                }
            },
            {
                $addFields: {
                    commentCount: { $size: '$comments' }
                }
            },
            // Hot score formula inspired by Reddit: log10(max(|score|,1)) + sign(score)*ageWeight
            { $addFields: {
                hotScore: {
                    $add: [
                        { $cond: [ { $gt: ['$score', 0] }, 1, { $cond: [ { $lt: ['$score', 0] }, -1, 0 ] } ] },
                        { $divide: [ { $log10: { $add: [ { $abs: '$score' }, 1 ] } }, 10 ] },
                        { $divide: [ { $subtract: [ new Date(), '$createdAt' ] }, 1000*60*60*24 ] } // days since epoch factor (simplified)
                    ]
                }
            } },
            {
                $project: {
                    confession: 1,
                    createdAt: 1,
                    userData: {
                        _id: 1,
                        name: 1,
                        email: 1
                    },
                    categoryData: {
                        _id: 1,
                        name: 1 // change as per your schema
                    },
                    upvotes: 1,
                    downvotes: 1,
                    score: 1,
                    commentCount: 1,
                    hotScore: 1,
                    votes: 1,
                    comments: 1
                }
            }
        ];

        if (sortType === 'top') {
            pipeline.push({ $sort: { score: -1, createdAt: -1 } });
        } else if (sortType === 'hot') {
            pipeline.push({ $sort: { hotScore: -1 } });
        } else { // new
            pipeline.push({ $sort: { createdAt: -1 } });
        }
        return pipeline;
}

module.exports={
    getConfessionPipeline
}