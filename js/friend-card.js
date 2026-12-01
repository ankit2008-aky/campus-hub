
 // =========================================================
 // Issue #2: Add Friend card
 // =========================================================

 // 1. Select HTML elements
 const friendBtn = document.querySelector("#friendBtn");
 const friendStatus = document.querySelector("#friendStatus");

 // 2. Initial friend status
 let isFriend = false;

 // 3. Add click event
 friendBtn.addEventListener("click", function () {

     // 4. Toggle friend status
     isFriend = !isFriend;

     // 5. Update status text
     friendStatus.textContent = isFriend ? "Friends" : "Stranger";

     // 6. Update status CSS class
     friendStatus.classList.toggle("friends", isFriend);

     // 7. Update button text
     friendBtn.textContent = isFriend ? "Remove Friend" : "Add Friend";

     // 8. Update button CSS class
     friendBtn.classList.toggle("added", isFriend);

 });
