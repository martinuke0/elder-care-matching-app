export default function Home() {
  return (
    <main style={{ maxWidth: 640, margin: "40px auto", padding: 20, fontFamily: "system-ui" }}>
      <h1>Find Reliable In-Home Care</h1>
      <p>Matching families with caregivers in areas where supply is critically low.</p>
      <div style={{ display: "grid", gap: 16 }}>
        <section>
          <h2>For Families</h2>
          <form style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <input placeholder="Your name" style={{ padding: 8 }} />
            <input placeholder="Parent's location (city/zip)" style={{ padding: 8 }} />
            <textarea placeholder="Care needs (companion, personal care, overnight, etc.)" style={{ padding: 8 }} />
            <button style={{ padding: 10, background: "#059669", color: "white", border: "none" }}>Request Match</button>
          </form>
        </section>
        <section>
          <h2>For Caregivers</h2>
          <form style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <input placeholder="Name" style={{ padding: 8 }} />
            <input placeholder="Service area" style={{ padding: 8 }} />
            <textarea placeholder="Experience & availability" style={{ padding: 8 }} />
            <button style={{ padding: 10, background: "#2563eb", color: "white", border: "none" }}>Join as Caregiver</button>
          </form>
        </section>
      </div>
    </main>
  );
}
