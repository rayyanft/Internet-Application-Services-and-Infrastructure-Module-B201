async function loadExamplePost() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

    // fetch tidak melempar error otomatis saat status HTTP 404/500, jadi response.ok wajib dicek
    if (!response.ok) {
      throw new Error(`Permintaan gagal dengan status ${response.status}`);
    }

    const post = await response.json();
    console.log("Judul contoh:", post.title);
  } catch (error) {
    console.error("Data contoh tidak dapat dimuat:", error.message);
  }
}

loadExamplePost();
