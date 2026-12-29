---
title: Datenquellen und Methodik
description: Verwendete offene Geodaten, Koordinatensystem, Arbeitsablauf und methodische Grenzen bei Gruener Mars.
---

## Koordinatensystem

Alle räumlichen Analysen, Flächenberechnungen und Kartenlayouts für Projekte in Bayern werden im amtlichen Koordinatensystem **ETRS89 / UTM zone 32N (EPSG:25832)** erstellt.

## Verwendete offene Datenquellen

* **GeodatenOnline / OpenData Bayern:** DOP 20, DGM, LoD2 und ALKIS (Verwaltungsgebiete sowie Tatsächliche Nutzung), Bayerische Vermessungsverwaltung (CC BY 4.0)
* **UmweltAtlas Bayern (LfU):** Übersichtsbodenkarte 1:25.000 (ÜBK 25), Wasser- und Schutzgebietsdaten, Bayerisches Landesamt für Umwelt
* **DWD Open Data:** Meteorologische Zeitreihen zu Niederschlag, Temperatur und weiteren Klimaparametern
* **OpenStreetMap:** Wege, Straßen, Infrastruktur und räumlicher Kontext
* **Copernicus / Sentinel-2:** Multispektrale Satellitendaten für explorative Vegetationsanalysen
* **TTN / Sensor.Community / openSenseMap:** Öffentliche IoT- und Umweltsensordaten für Pilot- und Demonstrationsprojekte

## Standard-Arbeitsablauf in QGIS

1. Zuschnitt der Nutzungsdaten (*Clip*) auf die jeweilige Gemeindegrenze bzw. das Projektgebiet.
2. Filterung auf die relevante Nutzungsklasse (z. B. landwirtschaftlich genutzte Flächen) und Kategorisierung nach Attributen.
3. Flächenberechnung in Hektar über den QGIS-Feldrechner (`round($area / 10000, 2)`) sowie statistische Auswertung nach Kategorien.
4. Kartengestaltung im QGIS Print Layout mit Quellen- und Stichtagsangabe sowie Export als Bilddatei und PDF.

## Methodische Prinzipien und bekannte Grenzen

* **Quellentransparenz:** Jede Karte nennt Datenquelle, Abrufdatum und Lizenzbedingungen.
* **Keine Scheingenauigkeit:** Gemessene, übernommene, abgeleitete und geschätzte Daten werden klar getrennt ausgewiesen.
* **DOP 20 (RGB) und NDVI:** Ein reines RGB-Orthofoto ist keine multispektrale Quelle und eignet sich nicht für die Berechnung eines standardmäßigen NDVI. Dafür sind NIR- bzw. Red-Edge-Kanäle (z. B. Sentinel-2) erforderlich.
* **DGM-Abflussanalysen:** Modellierte topografische Fließwege sind keine amtliche Starkregen- oder Hochwassergefahrenkarte.
* **LoD2-Solarpotenzial:** Abschätzungen aus 3D-Gebäudemodellen sind Orientierungswerte und hängen von Verschattung, Vegetation, Dachneigung und Modellqualität ab.
* **Wasserschutzgebiete (WSG):** Eine Überlagerung mit Agrarflächen ist ein informatives Screening und ersetzt keine rechtliche oder agronomische Einzelfallprüfung.
* **IoT-Sensordaten:** Messwerte aus offenen Netzen können sich in Kalibrierung, Verfügbarkeit und zeitlicher Abdeckung unterscheiden und dienen ausschließlich Projekt- oder Pilotzwecken.
