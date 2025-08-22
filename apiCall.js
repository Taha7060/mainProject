const form = document.getElementById("apodForm");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const date = document.getElementById("date").value;
  const apiKey = "FXTXnOvEWYDdcF5uB6l9LTcFMNMHI3EFLIQqO6a3";
  const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;

  console.log("apiUrl is: ", apiUrl);

  resultDiv.innerHTML = "Loading...";

  try {
    const response = await fetch(apiUrl);
    // if (!response.ok) {
    //   throw new Error("Failed to fetch data");
    // }

    const data = await response.json();

    console.log("data is:", data);

    resultDiv.innerHTML = `
      <h2>${data.title}</h2>
      <p><strong>Date:</strong> ${data.date}</p>
      <img src="${data.url}" alt="${data.title}" />
      <p>${data.explanation}</p>
      ${data.copyright ? `<p><em>© ${data.copyright}</em></p>` : ""}
    `;
  } catch (error) {
    // resultDiv.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
  }
});
