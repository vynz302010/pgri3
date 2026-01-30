function home() {
  app.innerHTML = `
    <section class="page hero">
      <h1>Mencetak Pemimpin Masa Depan</h1>
      <p>Sekolah unggul berbasis karakter</p>
      <div class="cards">
        ${beritaDB.map(b => `
          <div class="card">
            <h3>${b.title}</h3>
            <p>${b.desc}</p>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}
