

const calendar = document.getElementById("calendar");
const emotionList = document.querySelectorAll(".emotion-list img");

const memo = document.getElementById("memo");

const saveButton = document.getElementById("saveButton");

const message = document.getElementById("message");

const popup = document.getElementById("savePopup");

const historyTrack = document.getElementById("historyTrack");

const charCount = document.getElementById("charCount");



let selectedDay = null;

let selectedEmotion = null;

let history = JSON.parse(
    localStorage.getItem("emotionHistory")
) || [];



function createCalendar(){

    calendar.innerHTML = "";

    for(let i = 1; i <= 31; i++){

        const day = document.createElement("div");

        day.className = "day";

        day.dataset.day = i;

        day.innerHTML = `
            <div class="day-number">${i}</div>

            <img class="day-icon"
            src=""
            alt="">
        `;

        calendar.appendChild(day);

    }

}

createCalendar();



const today = new Date().getDate();

document.querySelectorAll(".day").forEach(day=>{

    if(Number(day.dataset.day)===today){

        day.classList.add("today");

    }

});



document.querySelectorAll(".day").forEach(day=>{

    day.addEventListener("click",()=>{

        document.querySelectorAll(".day")
        .forEach(d=>{

            d.classList.remove("selected");

        });

        day.classList.add("selected");

        selectedDay = day.dataset.day;

        loadDayData();

    });

});



memo.addEventListener("input",()=>{

    charCount.textContent =
    memo.value.length + " / 50";

});



function loadDayData(){

    const saveData = history.find(item=>{

        return item.day == selectedDay;

    });

    if(saveData){

        memo.value = saveData.memo;

        charCount.textContent =
        memo.value.length + " / 50";

        document.querySelector(
            `.day[data-day="${selectedDay}"] img`
        ).src = saveData.image;

    }else{

        memo.value = "";

        charCount.textContent = "0 / 50";

    }

}

emotionList.forEach(icon=>{

    icon.addEventListener("click",()=>{

        if(selectedDay == null){

            alert("日にちを選択してください！");

            return;

        }

        selectedEmotion = {

            image: icon.src,

            name: icon.dataset.emotion

        };


        const target = document.querySelector(

            `.day[data-day="${selectedDay}"] img`

        );

        target.src = icon.src;

        target.alt = icon.dataset.emotion;

        target.classList.add("pop");

        setTimeout(()=>{

            target.classList.remove("pop");

        },250);

        message.textContent="感情を選択しました！";

    });

});




saveButton.addEventListener("click",()=>{

    if(selectedDay == null){

        alert("日にちを選択してください！");

        return;

    }

    const dayIcon = document.querySelector(

        `.day[data-day="${selectedDay}"] img`

    );

    if(dayIcon.src===""){

        alert("感情を選択してください！");

        return;

    }

    saveEmotion();

});





function saveEmotion(){

    const dayIcon = document.querySelector(

        `.day[data-day="${selectedDay}"] img`

    );

    const newData={

        day:selectedDay,

        image:dayIcon.src,

        emotion:dayIcon.alt,

        memo:memo.value

    };




    const index=history.findIndex(item=>{

        return item.day==selectedDay;

    });

    if(index>=0){

        history[index]=newData;

    }

    else{

        history.unshift(newData);

    }




    localStorage.setItem(

        "emotionHistory",

        JSON.stringify(history)

    );




    popup.style.display="block";



    setTimeout(()=>{

        popup.style.display="none";

    },1800);



    message.textContent="保存しました！";



    displayHistory();

}
削除
function displayHistory(){

    historyTrack.innerHTML="";

    if(history.length===0){

        historyTrack.innerHTML=`
        <div class="history-card">
            <p>まだ記録がありません</p>
        </div>
        `;

        return;
    }

    // 1回目
    history.forEach((item,index)=>{

        createCard(item,index);

    });

    // 2回目（無限スクロール用）
    history.forEach((item,index)=>{

        createCard(item,index);

    });

    // 削除ボタン
    document.querySelectorAll(".delete-btn").forEach(btn=>{

        btn.addEventListener("click",()=>{

            const index=btn.dataset.index;

            history.splice(index,1);

            localStorage.setItem(
                "emotionHistory",
                JSON.stringify(history)
            );

            displayHistory();

        });

    });

}



function createCard(item,index){

    const card = document.createElement("div");

    card.className = "history-card";

    card.innerHTML = `

        <img src="${item.image}" alt="感情">

        <div class="history-date">
            ${item.day}日
        </div>

        <div class="history-comment">
            ${item.memo || "コメントなし"}
        </div>

        <button class="delete-btn" data-index="${index}">
            ×
        </button>

    `;

    historyTrack.appendChild(card);

}
const blank2=document.createElement("div");

blank2.className="history-space";

historyTrack.appendChild(blank2);