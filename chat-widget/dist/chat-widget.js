(()=>{var x="http://127.0.0.1:8000";async function c(s,e=null){let t=await fetch(`${x}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:s,conversation_id:e})});if(!t.ok)throw new Error(`API request failed: ${t.status}`);return await t.json()}var l=null;function p(){let s=document.createElement("button");s.className="ai-chat-button",s.innerHTML="\u{1F4AC}";let e=document.createElement("div");e.className="ai-chat-window",e.innerHTML=`
        <div class="ai-chat-header">
            AI Assistant
        </div>

        <div class="ai-chat-messages">
        </div>

        <div class="ai-chat-input">

            <input
                type="text"
                placeholder="Ask a question..."
            />

            <button>
                Send
            </button>

        </div>
    `,document.body.appendChild(s),document.body.appendChild(e);let t=e.querySelector(".ai-chat-messages"),o=e.querySelector("input"),u=e.querySelector(".ai-chat-input button");s.addEventListener("click",()=>{e.style.display==="flex"?e.style.display="none":e.style.display="flex"});function d(n,a){let i=document.createElement("div");i.className=`message ${a}`,i.textContent=n,t.appendChild(i),t.scrollTop=t.scrollHeight}async function r(){let n=o.value.trim();if(n){d(n,"user"),o.value="";try{d("Thinking...","assistant");let a=await c(n,l);l=a.conversation_id;let i=t.querySelectorAll(".assistant"),h=i[i.length-1];h.textContent=a.answer}catch(a){d("Sorry, I could not connect to the AI service.","error"),console.error(a)}}}u.addEventListener("click",r),o.addEventListener("keydown",n=>{n.key==="Enter"&&r()})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",p):p();})();
