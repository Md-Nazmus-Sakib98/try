const btns = document.querySelectorAll(".Ambulance-btn");
const displayBtn = document.getElementById("Display-count"); 
let clickCount = 0;

if (btns) {
  btns.forEach(function(btn) {
    btn.addEventListener("click", function(e) {
      clickCount++; 
      displayBtn.textContent = `${clickCount}`;
    });
  });
}

function handleCopyClick() {
  const copyBtns = document.querySelectorAll(".copy-btn");
  const copyCountDisplay = document.getElementById("copy-count");
  let copyClickCount = 0;

  copyBtns.forEach(function(btn) {
    btn.addEventListener("click", function(e) {
      copyClickCount++; 
      copyCountDisplay.textContent = `Copy count: ${copyClickCount}`; 
    });
  });
}
handleCopyClick();


function getElementBy(id){
  const element = document.getElementById(id);
  return element;   
}
let y = document.querySelectorAll(".callButton")
y.forEach((x)=>{
  x.addEventListener('click',()=>{
const now = new Date();
const call1 = document.getElementById('call1');

// Get hours, minutes, seconds (make sure these come before using them)
const formattedTime2 = now.getHours().toString().padStart(2, '0');
const formattedTime3 = now.getMinutes().toString().padStart(2, '0');
const formattedTime4 = now.getSeconds().toString().padStart(2, '0');


// Create a list item
const li = document.createElement('li');

// Set the innerHTML with formatted time
li.innerHTML = `${formattedTime2}:${formattedTime3}:${formattedTime4}`;

// Append to the call history container
call1.appendChild(li);

// Optional: trigger a call function
makeCall();

})
  
})



// .addEventListener("click", function () {
//   const call = document.getElementById("call-1").innerText;
//   console.log("call-1 text:", call);
// });

  let copyNumberCount = 0;

    function copyHotline() {
      const hotlineNumber = document.getElementById("hotlineNumber").value;

      navigator.clipboard.writeText(hotlineNumber.value)
        .then(() => {
          alert("📋 Number copied to clipboard!");
          copyNumberCount++;
          document.getElementById("copyCount").innerText = copyNumberCount;
        })
        .catch(err => {
          console.error("Copy failed:", err);
        });
    }

    function logCallTime() {
      const now = new Date();
      // const formattedTime = now.toLocaleString();

      const history = document.getElementById("callHistory");
      const entry = document.createElement("li");
      entry.innerText = `📞 Call made at ${now}`;
      history.appendChild(entry);  
    }
      let copyCount = 0;

    function copyHotline() {
      const hotlineNumber = document.getElementById("hotlineNumber").innerText;

      navigator.clipboard.writeText(hotlineNumber)
        .then(() => {
          alert("📋 Number copied to clipboard!");
          copyCount++;
          document.getElementById("copyCount").innerText = copyCount;
        })
        .catch(err => {
          console.error("Copy failed:", err);
        });
    }

    function logCallTime() {
      const hotlineName = document.getElementById("hotlineTitle").innerText;
      const now = new Date();
      const formattedTime = now.toLocaleString();

      const list = document.querySelector("#callHistoryList");
      const listItem = document.createElement("li");
      listItem.className = "text-sm border-b pb-2";

      listItem.innerHTML = `
        <p class="font-semibold">${hotlineName}</p>
        <p class="text-gray-500 text-xs">${formattedTime}</p>
      `;

      list.prepend(listItem);
    }

    function clearCallHistory() {
      document.querySelector("#callHistoryList").innerHTML = '';
    }
   let coins = 100;

function makeCall() {
 
  if (coins >= 20) {

    coins -= 20;
    document.getElementById("coinCount").innerText = coins;

    // const now = new Date();
    // const formattedTime = now.toLocaleString();
    // const history = document.getElementById("callHistory");
    // const entry = document.createElement("li");
    // entry.innerText = `📞 Call made at ${formattedTime}`;
    // history.appendChild(entry);
    
    // if (coins === 0) {
    //   document.getElementById("callButton").disabled = true;
    //   document.getElementById("callButton").innerText = "No coins left 💸";
    // }
  } else {
    alert("Not enough coins to make a call!");
  }
}
function getElement(id) {
  const element = document.getElementById(id);
  return element;
}

// document.getElementById("call-btn-1").addEventListener("click", function () {
//   const title = getElement("call-title-1");
//   console.log(title);
// });
