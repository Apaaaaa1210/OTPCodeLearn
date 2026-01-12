function requestOTP() {
  const email = document.getElementById("email").value;

  fetch("http://localhost:3000/otp/request-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  })
    .then((res) => res.json())
    .then((data) => alert(data.message))
    .catch(console.error);
}

function verifyOTP() {
  const email = document.getElementById("email").value;
  const otp = document.getElementById("otp").value;

  fetch("http://localhost:3000/otp/verify-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp }),
  })
    .then((res) => res.json())
    .then((data) => alert(data.message))
    .catch(console.error);
}
