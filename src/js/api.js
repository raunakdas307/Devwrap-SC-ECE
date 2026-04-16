//if not seperate file, you can integrate this within main.js.

// Simulated API call (fake delay)
export async function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "Learn JavaScript" },
        { id: 2, title: "Build Project" }
      ]);
    }, 500);
  });
}

// Simulated AI response
export async function getAIResponse(input) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`AI suggestion for: ${input}`);
    }, 500);
  });
}