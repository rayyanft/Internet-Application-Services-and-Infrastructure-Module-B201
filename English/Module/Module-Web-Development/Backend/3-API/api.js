async function loadExamplePost() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

    // fetch only rejects on network failures, not HTTP 4xx/5xx statuses, so check response.ok
    if (!response.ok) {
      throw new Error(`Network request failed with status ${response.status}`);
    }

    const post = await response.json();
    console.log("Sample title:", post.title);
  } catch (error) {
    console.error("Failed to load sample data:", error.message);
  }
}

loadExamplePost();
