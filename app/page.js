const apps = [
  { id: 'driver', name: 'Cockpit Driver', file: 'Cockpit-Driver.apk', text: 'Dark amber theme built around speed and the road.',
    features: ['Large GPS speed', 'Tilted 3D road graphic and Maps button', 'Music play and skip controls', 'CarPlay button for your installed app', 'Right-hand or left-hand drive'] },
  { id: 'classic', name: 'Cockpit Classic', file: 'Cockpit-Classic.apk', text: 'Teal cards with clock and shortcuts you choose.',
    features: ['Clock and GPS speed', 'Music play and skip controls', 'Your favourite app shortcuts', 'Show, hide and reorder cards', 'CarPlay button for your installed app'] },
];

export default function Home() {
  return (
    <>
      <header>
        <h1>A new dashboard for your Android car stereo</h1>
        <p>Two launchers with big controls. Pick the one that suits your drive.</p>
        {apps.map((a) => <a key={a.id} className="pill" href={`#${a.id}`}>See {a.name}</a>)}
      </header>
      <main>
        {apps.map((a) => (
          <section key={a.id} id={a.id}>
            <div className="screen"><img src={`/${a.id}.jpg`} alt={`${a.name} home screen`} width="1024" height="576" /></div>
            <div>
              <h2>{a.name}</h2>
              <p>{a.text}</p>
              <ul>{a.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <a className="pill solid" href={`/${a.file}`} download>Download {a.name}</a>
            </div>
          </section>
        ))}
        <h2>Install on your stereo</h2>
        <ol>
          <li>Download the APK.</li>
          <li>Copy it to a USB drive and open it on the stereo.</li>
          <li>Allow installation from unknown sources, then choose it as your Home app.</li>
        </ol>
      </main>
      <footer><p>Needs Android 5 or later. CarPlay needs a separate compatible app on your stereo.</p></footer>
    </>
  );
}
