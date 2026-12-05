document.getElementById("year").textContent = new Date().getFullYear();

var form = document.getElementById("demo-form");
var msg = document.getElementById("form-msg");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var data = new FormData(form);
  var link = (data.get("song_link") || "").trim();
  var email = (data.get("email") || "").trim();
  var genre = (data.get("genre") || "").trim();
  var bio = (data.get("bio") || "").trim();
  if (!link || !email || !genre || !bio) {
    msg.textContent = "Please fill in all four fields: song link, email, genre, and bio.";
    return;
  }
  var subject = encodeURIComponent("Demo Submission");
  var body = encodeURIComponent(
    "Song link: " + link + "\nEmail: " + email + "\nGenre: " + genre + "\n\nBio:\n" + bio
  );
  msg.textContent = "Opening your email app with your demo ready to send to eulogeotcm@gmail.com.";
  window.location.href = "mailto:eulogeotcm@gmail.com?subject=" + subject + "&body=" + body;
});
