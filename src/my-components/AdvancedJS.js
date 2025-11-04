import React, { useEffect, useMemo, useRef, useState } from "react";

function AdvancedJS() {
  const [activeDemo, setActiveDemo] = useState(1);

  // Left-side menu
  const demos = [
    { id: 1, title: "Address search & auto-complete" },
    { id: 2, title: "Slideshows (auto + manual)" },
    { id: 3, title: "Local storage + image upload" },
    { id: 4, title: "Drag-and-drop courtesy phones" },
    { id: 5, title: "Interactive NZ map + geolocation" },
  ];

  // -------------------------------
  // Demo 1: Address search & auto-complete
  // -------------------------------
  const AddressAutocompleteDemo = () => {
    const sampleAddresses = useMemo(
      () => [
        "251 Gloucester Street, Taradale, Napier 4112",
        "1 Dickens Street, Napier 4110",
        "100 Emerson Street, Napier 4110",
        "5 Tennyson Street, Napier 4110",
        "123 Heretaunga Street East, Hastings 4122",
        "200 Karamu Road North, Hastings 4122",
        "10 Dalton Street, Napier 4110",
      ],
      []
    );
    const [query, setQuery] = useState("");
    const suggestions = useMemo(() => {
      const q = query.trim().toLowerCase();
      if (!q) return [];
      return sampleAddresses.filter((addr) => addr.toLowerCase().includes(q)).slice(0, 5);
    }, [query, sampleAddresses]);

    const [form, setForm] = useState({
      street: "",
      suburb: "",
      city: "",
      postcode: "",
    });

    const parseAddress = (address) => {
      // Very simple parser based on expected format: "Street, Suburb, City Postcode"
      // Example: "251 Gloucester Street, Taradale, Napier 4112"
      try {
        const [streetPart, suburbPart, cityPost] = address.split(",").map((s) => s.trim());
        const cityParts = cityPost.split(" ").filter(Boolean);
        const postcode = cityParts.pop();
        const city = cityParts.join(" ");
        return {
          street: streetPart || "",
          suburb: suburbPart || "",
          city: city || "",
          postcode: postcode || "",
        };
      } catch {
        return { street: "", suburb: "", city: "", postcode: "" };
      }
    };

    const onSelectSuggestion = (addr) => {
      const parsed = parseAddress(addr);
      setForm(parsed);
      setQuery(addr);
    };

    return (
      <div style={{ padding: 20 }}>
        <h2>Demo 1: Address search & auto-complete</h2>
        <p>Type to search and auto-fill address fields.</p>
        <div style={{ maxWidth: 480 }}>
          <label><strong>Search address:</strong></label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Start typing an address..."
            style={{ width: "100%", padding: 8, marginTop: 6 }}
          />
          {suggestions.length > 0 && (
            <ul style={{ listStyle: "none", padding: 0, border: "1px solid #ccc", marginTop: 6 }}>
              {suggestions.map((s, i) => (
                <li
                  key={i}
                  style={{ padding: "8px 10px", cursor: "pointer", background: "#fff" }}
                  onClick={() => onSelectSuggestion(s)}
                  onKeyDown={(e) => e.key === "Enter" && onSelectSuggestion(s)}
                  tabIndex={0}
                >
                  {s}
                </li>
              ))}
            </ul>
          )}

          <div style={{ marginTop: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: 8, alignItems: "center" }}>
              <label>Street</label>
              <input value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} />
              <label>Suburb</label>
              <input value={form.suburb} onChange={(e) => setForm({ ...form, suburb: e.target.value })} />
              <label>City</label>
              <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              <label>Postcode</label>
              <input value={form.postcode} onChange={(e) => setForm({ ...form, postcode: e.target.value })} />
            </div>
          </div>
        </div>
      </div>
    );
  };

  // -------------------------------
// Demo 2: Slideshows (auto + manual)
// -------------------------------
const phoneImages = [
  { src: "/phone1.jpg", alt: "iPhone" },
  { src: "/phone3.jpg", alt: "Samsung Galaxy" },
  { src: "/phone2.jpg", alt: "Nokia" },
];

const SlideshowsDemo = () => {
  // Auto slideshow
  const [autoIdx, setAutoIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setAutoIdx((i) => (i + 1) % phoneImages.length);
    }, 2000);
    return () => clearInterval(t);
  }, []);

  // Manual slideshow
  const [manualIdx, setManualIdx] = useState(0);
  const next = () => setManualIdx((i) => (i + 1) % phoneImages.length);
  const prev = () => setManualIdx((i) => (i - 1 + phoneImages.length) % phoneImages.length);

  return (
    <div style={{ padding: 20 }}>
      <h2>Demo 2: Slideshows (auto + manual)</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <h4>Auto Slideshow</h4>
          <img
            src={phoneImages[autoIdx].src}
            alt={phoneImages[autoIdx].alt}
            style={{ width: 360, height: 220, objectFit: "cover", border: "1px solid #ccc" }}
          />
          <p style={{ marginTop: 8, color: "#555" }}>{phoneImages[autoIdx].alt}</p>
        </div>
        <div>
          <h4>Manual Slideshow</h4>
          <img
            src={phoneImages[manualIdx].src}
            alt={phoneImages[manualIdx].alt}
            style={{ width: 360, height: 220, objectFit: "cover", border: "1px solid #ccc" }}
          />
          <div style={{ marginTop: 8 }}>
            <button onClick={prev} style={{ marginRight: 8 }}>Prev</button>
            <button onClick={next}>Next</button>
          </div>
          <p style={{ marginTop: 8, color: "#555" }}>{phoneImages[manualIdx].alt}</p>
        </div>
      </div>
    </div>
  );
};


  // -------------------------------
  // Demo 3: Local storage + image upload
  // -------------------------------
  const LocalStorageDemo = () => {
    const [fontSize, setFontSize] = useState(() => localStorage.getItem("pref_fontSize") || "16");
    const [theme, setTheme] = useState(() => localStorage.getItem("pref_theme") || "light");
    const [imageURL, setImageURL] = useState(() => localStorage.getItem("pref_imageURL") || "");
    const fileInput = useRef(null);

    useEffect(() => {
      localStorage.setItem("pref_fontSize", fontSize);
    }, [fontSize]);
    useEffect(() => {
      localStorage.setItem("pref_theme", theme);
    }, [theme]);
    useEffect(() => {
      if (imageURL) localStorage.setItem("pref_imageURL", imageURL);
    }, [imageURL]);

    const onUpload = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => setImageURL(reader.result);
      reader.readAsDataURL(file);
    };

    const styles = {
      container: {
        padding: 20,
        background: theme === "dark" ? "#0f172a" : "#fff",
        color: theme === "dark" ? "#e5e7eb" : "#111827",
        minHeight: 300,
      },
      content: { fontSize: Number(fontSize) },
    };

    return (
      <div style={styles.container}>
        <h2>Demo 3: Local storage + image upload</h2>
        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 16 }}>
          <div>
            <label><strong>Font size:</strong></label>
            <input
              type="range"
              min="12"
              max="24"
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value)}
              style={{ width: "100%" }}
            />
            <div style={{ marginTop: 10 }}>
              <label><strong>Theme:</strong></label>
              <select value={theme} onChange={(e) => setTheme(e.target.value)} style={{ width: "100%", marginTop: 6 }}>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>
            <div style={{ marginTop: 10 }}>
              <label><strong>Upload repair image:</strong></label>
              <input ref={fileInput} type="file" accept="image/*" onChange={onUpload} style={{ width: "100%", marginTop: 6 }} />
            </div>
          </div>
          <div style={styles.content}>
            <p>
              Here is your image that you uploaded
            </p>
            {imageURL ? (
              <img src={imageURL} alt="Uploaded repair" style={{ maxWidth: "100%", border: "1px solid #ccc" }} />
            ) : (
              <div style={{ padding: 20, border: "1px dashed #ccc", color: "#6b7280" }}>
                No image uploaded yet.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // -------------------------------
  // Demo 4: Drag-and-drop courtesy phones
  // -------------------------------
  const DragDropCourtesyDemo = () => {
    const items = [
      { id: "p1", type: "phone", name: "iPhone", bond: 275 },
      { id: "p2", type: "phone", name: "Samsung Galaxy", bond: 100 },
      { id: "p3", type: "phone", name: "Nokia", bond: 100 },
      { id: "c1", type: "charger", name: "iPhone Charger", bond: 30 },
      { id: "c2", type: "charger", name: "Samsung Charger", bond: 30 },
      { id: "c3", type: "charger", name: "Nokia Charger", bond: 30 },
    ];
    const [selected, setSelected] = useState([]);
    const totalBond = selected.reduce((sum, it) => sum + it.bond, 0);

    const onDragStart = (e, item) => {
      e.dataTransfer.setData("application/json", JSON.stringify(item));
    };
    const onDrop = (e) => {
      e.preventDefault();
      const data = e.dataTransfer.getData("application/json");
      if (!data) return;
      const item = JSON.parse(data);
      setSelected((prev) => (prev.find((p) => p.id === item.id) ? prev : [...prev, item]));
    };
    const onDragOver = (e) => e.preventDefault();

    const removeItem = (id) => setSelected((prev) => prev.filter((p) => p.id !== id));

    return (
      <div style={{ padding: 20 }}>
        <h2>Demo 4: Drag-and-drop courtesy phones</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div>
            <h4>Available items</h4>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {items.map((it) => (
                <li
                  key={it.id}
                  draggable
                  onDragStart={(e) => onDragStart(e, it)}
                  style={{
                    padding: "8px 10px",
                    marginBottom: 8,
                    border: "1px solid #ccc",
                    background: "#fff",
                    cursor: "grab",
                  }}
                >
                  {it.name} — ${it.bond}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Borrow basket (drop here)</h4>
            <div
              onDrop={onDrop}
              onDragOver={onDragOver}
              style={{ minHeight: 160, border: "2px dashed #64748b", padding: 12, background: "#f8fafc" }}
            >
              {selected.length === 0 ? (
                <p style={{ color: "#6b7280" }}>Drag items here.</p>
              ) : (
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {selected.map((it) => (
                    <li key={it.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <span>
                        {it.name} — ${it.bond}
                      </span>
                      <button onClick={() => removeItem(it.id)}>Remove</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div style={{ marginTop: 10 }}>
              <strong>Total bond: ${totalBond.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // -------------------------------
  // Demo 5: Interactive NZ map + geolocation
  // -------------------------------
  const NZMapGeoDemo = () => {
    // Simple shop list with lat/lon (approximate)
    const shops = [
      { id: "napier", name: "Napier Shop", lat: -39.4928, lon: 176.9120, addr: "251 Gloucester St, Taradale, Napier 4112" },
      { id: "hastings", name: "Hastings Shop", lat: -39.6395, lon: 176.8390, addr: "Heretaunga St E, Hastings 4122" },
      { id: "wellington", name: "Wellington Shop", lat: -41.2865, lon: 174.7762, addr: "Lambton Quay, Wellington 6011" },
      { id: "auckland", name: "Auckland Shop", lat: -36.8485, lon: 174.7633, addr: "Queen St, Auckland 1010" },
      { id: "christchurch", name: "Christchurch Shop", lat: -43.5321, lon: 172.6362, addr: "Colombo St, Christchurch 8011" },
    ];
    const [currentPos, setCurrentPos] = useState(null);
    const [nearest, setNearest] = useState(null);

    const haversine = (lat1, lon1, lat2, lon2) => {
      const R = 6371; // km
      const toRad = (v) => (v * Math.PI) / 180;
      const dLat = toRad(lat2 - lat1);
      const dLon = toRad(lon2 - lon1);
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };

    const locate = () => {
      if (!navigator.geolocation) {
        alert("Geolocation not supported in this browser.");
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const cur = { lat: latitude, lon: longitude };
          setCurrentPos(cur);
          // compute nearest
          let best = null;
          let bestDist = Infinity;
          for (const s of shops) {
            const d = haversine(cur.lat, cur.lon, s.lat, s.lon);
            if (d < bestDist) {
              bestDist = d;
              best = { ...s, distanceKm: d };
            }
          }
          setNearest(best);
        },
        () => alert("Unable to get location. Please allow permissions.")
      );
    };

    // Minimal SVG “map” with clickable shop markers
    const width = 540;
    const height = 360;
    const project = (lat, lon) => {
      // crude projection for demo: map NZ around lat [-47,-34], lon [166,179]
      const minLat = -47, maxLat = -34;
      const minLon = 166, maxLon = 179;
      const x = ((lon - minLon) / (maxLon - minLon)) * width;
      const y = ((maxLat - lat) / (maxLat - minLat)) * height;
      return { x, y };
    };

    return (
      <div style={{ padding: 20 }}>
        <h2>Demo 5: Interactive NZ map + geolocation</h2>
        <p>Click “Locate me” to find the nearest shop and show distance.</p>
        <button onClick={locate} style={{ marginBottom: 12 }}>Locate me</button>
        {nearest && (
          <div style={{ marginBottom: 12, padding: 10, border: "1px solid #ccc" }}>
            <strong>Nearest:</strong> {nearest.name} — {nearest.addr}
            <br />
            <strong>Distance:</strong> {nearest.distanceKm.toFixed(1)} km
          </div>
        )}
        <svg width={width} height={height} style={{ border: "1px solid #ccc", background: "#eef2ff" }}>
          {/* Simple NZ silhouette  */}
          <polygon
            points="220,40 260,60 280,100 260,140 220,180 200,220 220,260 240,300 220,320 200,300 180,260 160,220 160,180 180,140 200,100 200,60"
            fill="#93c5fd"
            stroke="#1e3a8a"
            strokeWidth="2"
          />
          {/* Shops */}
          {shops.map((s) => {
            const { x, y } = project(s.lat, s.lon);
            return (
              <g key={s.id} transform={`translate(${x},${y})`} style={{ cursor: "pointer" }}>
                <circle r="6" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1" />
                <text x="10" y="4" fontSize="12" fill="#111827">{s.name}</text>
              </g>
            );
          })}
          {/* Current position */}
          {currentPos && (() => {
            const p = project(currentPos.lat, currentPos.lon);
            return (
              <g transform={`translate(${p.x},${p.y})`}>
                <rect x="-6" y="-6" width="12" height="12" fill="#22c55e" stroke="#14532d" />
                <text x="14" y="4" fontSize="12" fill="#111827">You</text>
              </g>
            );
          })()}
        </svg>
      </div>
    );
  };

  // -------------------------------
  // Render selected demo
  // -------------------------------
  const renderDemoContent = () => {
    switch (activeDemo) {
      case 1:
        return <AddressAutocompleteDemo />;
      case 2:
        return <SlideshowsDemo />;
      case 3:
        return <LocalStorageDemo />;
      case 4:
        return <DragDropCourtesyDemo />;
      case 5:
        return <NZMapGeoDemo />;
      default:
        return <div style={{ padding: 20 }}><h2>Select a demo</h2></div>;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "60vh" }}>
      {/* Left side navigation */}
      <div
        style={{
          width: 240,
          backgroundColor: "#f0f0f0",
          padding: 10,
          borderRight: "1px solid #ccc",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Advanced JS Demos</h3>
        {demos.map((d) => (
          <button
            key={d.id}
            onClick={() => setActiveDemo(d.id)}
            style={{
              display: "block",
              width: "100%",
              margin: "6px 0",
              padding: "10px",
              backgroundColor: activeDemo === d.id ? "#2874A6" : "#fff",
              color: activeDemo === d.id ? "#fff" : "#000",
              border: "1px solid #ccc",
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            Demo {d.id}: {d.title}
          </button>
        ))}
      </div>

      {/* Right side content */}
      <div style={{ flex: 1, backgroundColor: "#fff" }}>
        {renderDemoContent()}
      </div>
    </div>
  );
}

export default AdvancedJS;
