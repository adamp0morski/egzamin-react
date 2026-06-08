import { useState } from "react";
import "./Gallery.css";

import obraz1 from "../../assets/obraz1.jpg";
import obraz2 from "../../assets/obraz2.jpg";
import obraz3 from "../../assets/obraz3.jpg";
import obraz4 from "../../assets/obraz4.jpg";
import obraz5 from "../../assets/obraz5.jpg";
import obraz6 from "../../assets/obraz6.jpg";
import obraz7 from "../../assets/obraz7.jpg";
import obraz8 from "../../assets/obraz8.jpg";
import obraz9 from "../../assets/obraz9.jpg";
import obraz10 from "../../assets/obraz10.jpg";
import obraz11 from "../../assets/obraz11.jpg";
import obraz12 from "../../assets/obraz12.jpg";

function App() {
  const [kwiaty, setKwiaty] = useState(true);
  const [zwierzeta, setZwierzeta] = useState(true);
  const [samochody, setSamochody] = useState(true);

  const [zdjecia, setZdjecia] = useState([
    { id: 0, alt: "Mak", filename: obraz1, category: 1, downloads: 35 },
    { id: 1, alt: "Bukiet", filename: obraz2, category: 1, downloads: 43 },
    { id: 2, alt: "Dalmatyńczyk", filename: obraz3, category: 2, downloads: 2 },
    { id: 3, alt: "Świnka morska", filename: obraz4, category: 2, downloads: 53 },
    { id: 4, alt: "Rotwailer", filename: obraz5, category: 2, downloads: 43 },
    { id: 5, alt: "Audi", filename: obraz6, category: 3, downloads: 11 },
    { id: 6, alt: "kotki", filename: obraz7, category: 2, downloads: 22 },
    { id: 7, alt: "Róża", filename: obraz8, category: 1, downloads: 33 },
    { id: 8, alt: "Świnka morska", filename: obraz9, category: 2, downloads: 123 },
    { id: 9, alt: "Foksterier", filename: obraz10, category: 2, downloads: 22 },
    { id: 10, alt: "Szczeniak", filename: obraz11, category: 2, downloads: 12 },
    { id: 11, alt: "Garbus", filename: obraz12, category: 3, downloads: 321 },
  ]);

  const pobierz = (id) => {
    const noweZdjecia = zdjecia.map((zdjecie) => {
      if (zdjecie.id === id) {
        return {
          ...zdjecie,
          downloads: zdjecie.downloads + 1,
        };
      }

      return zdjecie;
    });

    setZdjecia(noweZdjecia);
  };

  const filtrowaneZdjecia = zdjecia.filter((zdjecie) => {
    if (zdjecie.category === 1 && kwiaty) return true;
    if (zdjecie.category === 2 && zwierzeta) return true;
    if (zdjecie.category === 3 && samochody) return true;

    return false;
  });

  return (
    <div className="container">
      <h1>Kategorie zdjęć</h1>

      <label>
        <input
          type="checkbox"
          checked={kwiaty}
          onChange={() => setKwiaty(!kwiaty)}
        />
        Kwiaty
      </label>

      <label>
        <input
          type="checkbox"
          checked={zwierzeta}
          onChange={() => setZwierzeta(!zwierzeta)}
        />
        Zwierzęta
      </label>

      <label>
        <input
          type="checkbox"
          checked={samochody}
          onChange={() => setSamochody(!samochody)}
        />
        Samochody
      </label>

      <div className="galeria">
        {filtrowaneZdjecia.map((zdjecie) => (
          <div key={zdjecie.id} className="karta">
            <img src={zdjecie.filename} alt={zdjecie.alt} />

            <h4>Pobrań: {zdjecie.downloads}</h4>

            <button onClick={() => pobierz(zdjecie.id)}>
              Pobierz
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;