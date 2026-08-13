import { tweetsData } from './data.js'
import { v4 as uuidv4 } from 'https://jspm.dev/uuid';

document.addEventListener('click', function(e){
    if(e.target.dataset.like){
       handleLikeClick(e.target.dataset.like) 
    }
    else if(e.target.dataset.retweet){
        handleRetweetClick(e.target.dataset.retweet)
    }
    else if(e.target.dataset.reply){
        handleReplyClick(e.target.dataset.reply)
    }
    else if(e.target.dataset.replySubmit){
        handleReplySubmit(e.target.dataset.replySubmit)
    }
    else if(e.target.dataset.delete){
        handleDeleteTweet(e.target.dataset.delete)
    }
    else if(e.target.id === 'tweet-btn'){
        handleTweetBtnClick()
    }
})
 
function handleLikeClick(tweetId){ 
    const targetTweetObj = tweetsData.filter(function(tweet){
        return tweet.uuid === tweetId
    })[0]

    if (targetTweetObj.isLiked){
        targetTweetObj.likes--
    }
    else{
        targetTweetObj.likes++ 
    }
    targetTweetObj.isLiked = !targetTweetObj.isLiked
    render()
}

function handleRetweetClick(tweetId){
    const targetTweetObj = tweetsData.filter(function(tweet){
        return tweet.uuid === tweetId
    })[0]
    
    if(targetTweetObj.isRetweeted){
        targetTweetObj.retweets--
    }
    else{
        targetTweetObj.retweets++
    }
    targetTweetObj.isRetweeted = !targetTweetObj.isRetweeted
    render() 
}

function handleReplyClick(replyId){
    const repliesContainer = document.getElementById(`replies-${replyId}`)
    const replyBox = document.getElementById(`reply-box-${replyId}`)
    const replyInput = document.getElementById(`reply-input-${replyId}`)

    if (replyBox) {
        replyBox.classList.toggle('hidden')
    }

    if (repliesContainer) {
        repliesContainer.classList.remove('hidden')
    }

    if (replyInput) {
        replyInput.focus()
    }
}

function handleReplySubmit(replyId){
    const replyInput = document.getElementById(`reply-input-${replyId}`)
    const replyText = replyInput.value.trim()

    if (!replyText) {
        return
    }

    const targetTweetObj = tweetsData.find(function(tweet){
        return tweet.uuid === replyId
    })

    if (!targetTweetObj) {
        return
    }

    targetTweetObj.replies.push({
        handle: `@Scrimba`,
        profilePic: new URL('./images/scrimbalogo.png', import.meta.url).href,
        tweetText: replyText,
    })

    replyInput.value = ''
    render()
}

function handleDeleteTweet(tweetId){
    const tweetIndex = tweetsData.findIndex(function(tweet){
        return tweet.uuid === tweetId
    })

    if (tweetIndex >= 0) {
        tweetsData.splice(tweetIndex, 1)
        render()
    }
}

function handleTweetBtnClick(){
    const tweetInput = document.getElementById('tweet-input')

    if(tweetInput.value.trim()){
        tweetsData.unshift({
            handle: `@Scrimba`,
            profilePic: new URL('./images/scrimbalogo.png', import.meta.url).href,
            likes: 0,
            retweets: 0,
            tweetText: tweetInput.value.trim(),
            replies: [],
            isLiked: false,
            isRetweeted: false,
            uuid: uuidv4()
        })
    render()
    tweetInput.value = ''
    }

}

function getFeedHtml(){
    let feedHtml = ``
    
    tweetsData.forEach(function(tweet){
        
        let likeIconClass = ''
        
        if (tweet.isLiked){
            likeIconClass = 'liked'
        }
        
        let retweetIconClass = ''
        
        if (tweet.isRetweeted){
            retweetIconClass = 'retweeted'
        }
        
        let repliesHtml = ''
        
        if(tweet.replies.length > 0){
            tweet.replies.forEach(function(reply){
                repliesHtml+=`
<div class="tweet-reply">
    <div class="tweet-inner">
        <img src="${reply.profilePic}" class="profile-pic">
            <div>
                <p class="handle">${reply.handle}</p>
                <p class="tweet-text">${reply.tweetText}</p>
            </div>
        </div>
</div>
`
            })
        }
        
          
        feedHtml += `
<div class="tweet">
    <div class="tweet-inner">
        <img src="${tweet.profilePic}" class="profile-pic">
        <div class="tweet-main">
            <p class="handle">${tweet.handle}</p>
            <p class="tweet-text">${tweet.tweetText}</p>
            <div class="tweet-meta">
                <div class="tweet-details">
                    <span class="tweet-detail">
                        <i class="fa-regular fa-comment-dots"
                        data-reply="${tweet.uuid}"
                        ></i>
                        ${tweet.replies.length}
                    </span>
                    <span class="tweet-detail">
                        <i class="fa-solid fa-heart ${likeIconClass}"
                        data-like="${tweet.uuid}"
                        ></i>
                        ${tweet.likes}
                    </span>
                    <span class="tweet-detail">
                        <i class="fa-solid fa-retweet ${retweetIconClass}"
                        data-retweet="${tweet.uuid}"
                        ></i>
                        ${tweet.retweets}
                    </span>
                </div>
                <button class="delete-btn" data-delete="${tweet.uuid}">Delete</button>
            </div>
            <div class="reply-box hidden" id="reply-box-${tweet.uuid}">
                <textarea class="reply-input" id="reply-input-${tweet.uuid}" placeholder="Write a reply..."></textarea>
                <button class="reply-btn" data-reply-submit="${tweet.uuid}">Reply</button>
            </div>
        </div>            
    </div>
    <div class="hidden" id="replies-${tweet.uuid}">
        ${repliesHtml}
    </div>   
</div>
`
   })
   return feedHtml 
}

function render(){
    document.getElementById('feed').innerHTML = getFeedHtml()
}

render()

