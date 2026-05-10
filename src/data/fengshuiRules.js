// Mock data for when no API key is provided

export const mockFengShuiAnalysis = (roomType) => {
  const responses = {
    wohnzimmer: {
      score: 65,
      raumtyp: "wohnzimmer",
      probleme: [
        { bereich: "Sofa", beschreibung: "Das Sofa steht mit dem Rücken zur Tür. Das erzeugt unbewussten Stress (fehlende Befehlsposition).", schwere: "hoch", x: 40, y: 70 },
        { bereich: "Couchtisch", beschreibung: "Der eckige Glastisch hat scharfe Kanten, die 'Sha Qi' erzeugen.", schwere: "mittel", x: 60, y: 85 }
      ],
      empfehlungen: [
        { titel: "Sofa umstellen", aktion: "Stelle das Sofa an eine solide Wand, sodass du die Tür im Blick hast.", element: "Erde", prioritaet: 5 },
        { titel: "Ecken entschärfen", aktion: "Lege eine runde Decke oder stelle eine Pflanze neben den Tisch, um die scharfen Kanten zu brechen.", element: "Holz", prioritaet: 3 },
        { titel: "Lichtinsel schaffen", aktion: "Füge eine warme Stehlampe in der dunklen Ecke hinzu, um stagnierendes Qi zu aktivieren.", element: "Feuer", prioritaet: 4 }
      ],
      positives: [
        { bereich: "Fenster", beschreibung: "Viel natürliches Licht durch das große Fenster", x: 80, y: 30 },
        { bereich: "Fußboden", beschreibung: "Gute Balance von Holz-Elementen durch den Fußboden", x: 50, y: 90 }
      ],
      baguaZonen: {
        familie: "gut",
        reichtum: "blockiert",
        ruf: "ok"
      }
    },
    schlafzimmer: {
      score: 72,
      raumtyp: "schlafzimmer",
      probleme: [
        { bereich: "Spiegel", beschreibung: "Der Spiegel an der Schranktür reflektiert das Bett. Das sorgt für unruhigen Schlaf.", schwere: "hoch", x: 85, y: 50 },
        { bereich: "Bettkasten", beschreibung: "Kisten unter dem Bett blockieren den freien Fluss des Qi.", schwere: "hoch", x: 30, y: 80 }
      ],
      empfehlungen: [
        { titel: "Spiegel abdecken", aktion: "Verhänge den Spiegel nachts oder tausche die Schranktür aus.", element: "Wasser", prioritaet: 5 },
        { titel: "Ausmisten", aktion: "Räume den Platz unter dem Bett komplett frei für besseren Energiefluss.", element: "Erde", prioritaet: 5 },
        { titel: "Paar-Prinzip", aktion: "Stelle zwei identische Nachttische auf, um harmonische Partnerschafts-Energie zu fördern.", element: "Erde", prioritaet: 3 }
      ],
      positives: [
        { bereich: "Bett-Position", beschreibung: "Bett steht in einer guten Befehlsposition", x: 30, y: 60 },
        { bereich: "Wandfarbe", beschreibung: "Beruhigende Wandfarben", x: 20, y: 20 }
      ],
      baguaZonen: {
        partnerschaft: "ausbaufähig",
        gesundheit: "gut"
      }
    },
    kueche: {
      score: 55,
      raumtyp: "kueche",
      probleme: [
        { bereich: "Herd & Spüle", beschreibung: "Wasser und Feuer stehen direkt nebeneinander. Das erzeugt einen Element-Konflikt.", schwere: "hoch", x: 45, y: 55 }
      ],
      empfehlungen: [
        { titel: "Elemente trennen", aktion: "Stelle ein Holzschneidebrett oder eine Pflanze zwischen Spüle und Herd als Vermittler.", element: "Holz", prioritaet: 5 }
      ],
      positives: [
        { bereich: "Arbeitsfläche", beschreibung: "Sehr sauber, keine Unordnung auf Arbeitsflächen", x: 70, y: 60 }
      ],
      baguaZonen: {}
    },
    badezimmer: {
      score: 80,
      raumtyp: "badezimmer",
      probleme: [
        { bereich: "Toilette", beschreibung: "Deckel ist offen. Energie fließt symbolisch ab.", schwere: "mittel", x: 50, y: 70 }
      ],
      empfehlungen: [
        { titel: "Deckel schließen", aktion: "Gewöhne dir an, den Toilettendeckel immer zu schließen.", element: "Wasser", prioritaet: 4 },
        { titel: "Erde hinzufügen", aktion: "Lege gelbe oder beige Handtücher aus, um das überschüssige Wasserelement zu erden.", element: "Erde", prioritaet: 3 }
      ],
      positives: [
        { bereich: "Raumklima", beschreibung: "Helle, reinigende Atmosphäre", x: 50, y: 40 }
      ],
      baguaZonen: {}
    }
  };

  return responses[roomType] || responses.wohnzimmer;
};
