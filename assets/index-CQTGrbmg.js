import{v4 as e}from"https://jspm.dev/uuid";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=[{handle:`@TrollBot66756542 💎`,profilePic:`images/troll.jpg`,likes:27,retweets:10,tweetText:`Buy Bitcoin, ETH Make 💰💰💰 low low prices. 
            Guaranteed return on investment. HMU DMs open!!`,replies:[],isLiked:!1,isRetweeted:!1,uuid:`4b161eee-c0f5-4545-9c4b-8562944223ee`},{handle:`@Elon ✅`,profilePic:`images/musk.png`,likes:6500,retweets:234,tweetText:`I need volunteers for a one-way mission to Mars 🪐. No experience necessary🚀`,replies:[{handle:`@TomCruise ✅`,profilePic:`images/tcruise.png`,tweetText:`Yes! Sign me up! 😎🛩`},{handle:`@ChuckNorris ✅`,profilePic:`images/chucknorris.jpeg`,tweetText:`I went last year😴`}],isLiked:!1,isRetweeted:!1,uuid:`3c23454ee-c0f5-9g9g-9c4b-77835tgs2`},{handle:`@NoobCoder12`,profilePic:`images/flower.png`,likes:10,retweets:3,tweetText:`Are you a coder if you only know HTML?`,replies:[{handle:`@StackOverflower ☣️`,profilePic:`images/overflow.png`,tweetText:`No. Obviosuly not. Go get a job in McDonald's.`},{handle:`@YummyCoder64`,profilePic:`images/love.png`,tweetText:`You are wonderful just as you are! ❤️`}],isLiked:!1,isRetweeted:!1,uuid:`8hy671sff-c0f5-4545-9c4b-1237gyys45`}];document.addEventListener(`click`,function(e){e.target.dataset.like?n(e.target.dataset.like):e.target.dataset.retweet?r(e.target.dataset.retweet):e.target.dataset.reply?i(e.target.dataset.reply):e.target.dataset.replySubmit?a(e.target.dataset.replySubmit):e.target.dataset.delete?o(e.target.dataset.delete):e.target.id===`tweet-btn`&&s()});function n(e){let n=t.filter(function(t){return t.uuid===e})[0];n.isLiked?n.likes--:n.likes++,n.isLiked=!n.isLiked,l()}function r(e){let n=t.filter(function(t){return t.uuid===e})[0];n.isRetweeted?n.retweets--:n.retweets++,n.isRetweeted=!n.isRetweeted,l()}function i(e){let t=document.getElementById(`replies-${e}`),n=document.getElementById(`reply-box-${e}`),r=document.getElementById(`reply-input-${e}`);n&&n.classList.toggle(`hidden`),t&&t.classList.remove(`hidden`),r&&r.focus()}function a(e){let n=document.getElementById(`reply-input-${e}`),r=n.value.trim();if(!r)return;let i=t.find(function(t){return t.uuid===e});i&&(i.replies.push({handle:`@Scrimba`,profilePic:`images/scrimbalogo.png`,tweetText:r}),n.value=``,l())}function o(e){let n=t.findIndex(function(t){return t.uuid===e});n>=0&&(t.splice(n,1),l())}function s(){let n=document.getElementById(`tweet-input`);n.value.trim()&&(t.unshift({handle:`@Scrimba`,profilePic:`images/scrimbalogo.png`,likes:0,retweets:0,tweetText:n.value.trim(),replies:[],isLiked:!1,isRetweeted:!1,uuid:e()}),l(),n.value=``)}function c(){let e=``;return t.forEach(function(t){let n=``;t.isLiked&&(n=`liked`);let r=``;t.isRetweeted&&(r=`retweeted`);let i=``;t.replies.length>0&&t.replies.forEach(function(e){i+=`
<div class="tweet-reply">
    <div class="tweet-inner">
        <img src="${e.profilePic}" class="profile-pic">
            <div>
                <p class="handle">${e.handle}</p>
                <p class="tweet-text">${e.tweetText}</p>
            </div>
        </div>
</div>
`}),e+=`
<div class="tweet">
    <div class="tweet-inner">
        <img src="${t.profilePic}" class="profile-pic">
        <div class="tweet-main">
            <p class="handle">${t.handle}</p>
            <p class="tweet-text">${t.tweetText}</p>
            <div class="tweet-meta">
                <div class="tweet-details">
                    <span class="tweet-detail">
                        <i class="fa-regular fa-comment-dots"
                        data-reply="${t.uuid}"
                        ></i>
                        ${t.replies.length}
                    </span>
                    <span class="tweet-detail">
                        <i class="fa-solid fa-heart ${n}"
                        data-like="${t.uuid}"
                        ></i>
                        ${t.likes}
                    </span>
                    <span class="tweet-detail">
                        <i class="fa-solid fa-retweet ${r}"
                        data-retweet="${t.uuid}"
                        ></i>
                        ${t.retweets}
                    </span>
                </div>
                <button class="delete-btn" data-delete="${t.uuid}">Delete</button>
            </div>
            <div class="reply-box hidden" id="reply-box-${t.uuid}">
                <textarea class="reply-input" id="reply-input-${t.uuid}" placeholder="Write a reply..."></textarea>
                <button class="reply-btn" data-reply-submit="${t.uuid}">Reply</button>
            </div>
        </div>            
    </div>
    <div class="hidden" id="replies-${t.uuid}">
        ${i}
    </div>   
</div>
`}),e}function l(){document.getElementById(`feed`).innerHTML=c()}l();