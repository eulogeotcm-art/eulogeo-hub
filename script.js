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
  msg.textContent = "Sending your demo to Eulogeo...";
  fetch("https://formsubmit.co/ajax/eulogeotcm@gmail.com", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({
      _subject: "Demo Submission - Eulogeo Hub",
      _template: "table",
      "Song link": link,
      "Email": email,
      "Genre": genre,
      "Bio": bio
    })
  }).then(function (r) {
    if (!r.ok) throw new Error("send failed");
    msg.textContent = "Demo received. Thank you for sending it to Eulogeo Records.";
    form.reset();
  }).catch(function () {
    var subject = encodeURIComponent("Demo Submission");
    var body = encodeURIComponent(
      "Song link: " + link + "\nEmail: " + email + "\nGenre: " + genre + "\n\nBio:\n" + bio
    );
    msg.textContent = "Opening your email app with your demo ready to send to eulogeotcm@gmail.com.";
    window.location.href = "mailto:eulogeotcm@gmail.com?subject=" + subject + "&body=" + body;
  });
});
