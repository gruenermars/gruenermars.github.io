---
title: Datenquellen und Methodik
description: Verwendete Geodaten, Koordinatensystem und Arbeitsablauf in QGIS.
---

## Koordinatensystem

Alle räumlichen Analysen, Flächenberechnungen und Kartenlayouts wurden im amtlichen Koordinatensystem **ETRS89 / UTM zone 32N (EPSG:25832)** erstellt.

## Verwendete Datenquellen

* **DOP 20 (Farbe):** Digitales Orthophoto (WMS), Bayerische Vermessungsverwaltung (CC BY 4.0)
* **ALKIS (Verwaltungsgebiete & Tatsächliche Nutzung):** Gemeindegrenzen und Nutzungsarten (`nutzart`, `bez`), Bayerische Vermessungsverwaltung (CC BY 4.0)
* **Übersichtsbodenkarte 1:25.000 (ÜBK 25):** Kartiereinheiten der Böden, Bayerisches Landesamt für Umwelt (LfU)
* **Trinkwasserschutzgebiete (WSG):** Wasserschutzgebiete in Bayern, Bayerisches Landesamt für Umwelt (LfU)

## Arbeitsablauf

1. Zuschnitt der Nutzungsdaten (*Clip*) auf die Gemeindegrenze der Stadt Haar.
2. Filterung auf landwirtschaftlich genutzte Flächen (`"nutzart" = 'Landwirtschaft'`) und Kategorisierung nach `bez`.
3. Flächenberechnung in Hektar über den QGIS-Feldrechner (`round($area / 10000, 2)`) und Summierung mit *Statistics by categories*.
4. Kartengestaltung im QGIS Print Layout und Export als Web-JPEG und PDF.