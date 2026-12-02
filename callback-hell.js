// getMembers (orgId, cd);
// getPostByMember (memberId, cd);
// getCommentCountByPost (postId, cd);
// 콜백함수의 지옥

getMembers(1, function (members) {
    console.log("1. 멤버 조회 완료");
    getPostByMember(members[0].id, function (posts) {
        console.log("2. 게시글 조회 완료");
        getCommentCountByPost(posts[0].id, function (count) {
            console.log("3. 댓글 수 조회 완료");
            console.log("4. 최종 결과: " + count);
        });
    });
});

// 콜백함수의 지옥을 해결하기 위해 Promise를 사용합니다.
getMembers(1)
    .then(function (members) {
        console.log("1. 멤버 조회 완료");
        return getPostByMember(members[0].id);
    })
    .then(function (posts) {
        console.log("2. 게시글 조회 완료");
        return getCommentCountByPost(posts[0].id);
    })
    .then(function (count) {
        console.log("3. 댓글 수 조회 완료");
        console.log("4. 최종 결과: " + count);
    });
// Promise를 사용하면 콜백함수의 지옥을 피할 수 있습니다.