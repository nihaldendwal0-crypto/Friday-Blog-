const modal = document.getElementById("newsletter-modal");
const closeBtn = document.querySelector(".close-btn");

// पेज लोड होने के 3 सेकंड बाद पॉपअप दिखाएं
window.onload = function() {
    setTimeout(function() {
        modal.style.display = "block";
    }, 3000); 
};

// क्लोज बटन पर क्लिक करने पर बंद करें
closeBtn.onclick = function() {
    modal.style.display = "none";
};

// बाहर क्लिक करने पर बंद करें
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};