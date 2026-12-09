# Where Is Vancouver?

INFO250 Information Visualization · Project 2 · Group 14

We reconstruct and redesign Visual Capitalist and Terzo’s housing bubble risk poster for 21 cities. The redesigned ranking puts every score on a shared zero-based scale and links city selections between the ranking and the maps.

## View the project

- [Live interactive article (GitHub Pages)](https://dk-lastxuan.github.io/info250-housing-bubble-redesign/)
- [GitHub repository](https://github.com/DK-LastXuan/info250-housing-bubble-redesign)
- [X / Twitter thread (#MakeoverMonday 2026 W2)](https://x.com/Frank88325487/status/2130718496925585863)
- [Makeover Monday 2026 Week 2 community gallery](https://makeovermonday.vercel.app/submissions/2026/2) (submitted via official portal)
- [Article source](article.md) and [Jupyter notebook](Housing_Risk_Project2.ipynb).

## Run the notebook locally

1. Clone or download the repository and open a terminal in the project root.
2. Install the dependencies and start JupyterLab.

   ~~~sh
   python -m pip install jupyterlab matplotlib numpy pandas
   python -m jupyterlab
   ~~~

3. Open `Housing_Risk_Project2.ipynb` and choose **Run → Run All Cells**. The notebook uses the bundled `data/` and `support/` files and regenerates `explorer.html` in the project root.
4. Open `article.html` or `explorer.html` in a browser to view the results.

PyMuPDF and PScript are optional. They enable direct PDF extraction and compilation of the interactive controls. The bundled TSV and JavaScript provide the respective fallback inputs.

## Sources

- [UBS Global Real Estate Bubble Index 2025](https://www.ubs.com/global/en/media/display-page-ndp/en-20250923-grebi25.html). Data collected through August 28, 2025.
- [Visual Capitalist and Terzo’s original poster on Voronoi](https://www.voronoiapp.com/real-estate/Mapped-The-Biggest-Housing-Bubble-Risks-Globally-7348).
- [Natural Earth](https://www.naturalearthdata.com/downloads/) for geographic geometry.
