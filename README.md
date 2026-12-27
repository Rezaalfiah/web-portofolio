# Reza Alfiansyah | Data Analyst Portfolio

I graduated in Informatics from Universitas Gunadarma and passed my thesis defense on December 5, 2026. I’m based in Depok, Indonesia and looking for my first data analyst role. My other interests are data science and data engineering.

## Selected work

- **Sales across markets.** I checked sales records in BigQuery, compared annual totals by country and product category and presented three recommendations using Google Sheets and Slides.
- **[House prices and floor area](https://github.com/Rezaalfiah/portolsp).** I explored 545 records and built a Streamlit dashboard to compare price estimates against actual sales.
- **[Indonesian named entity recognition](https://github.com/Rezaalfiah/Ner-Skripsi#model-dan-hasil-penelitian).** My thesis compares two models on Indonesian journal abstracts about medicinal plants. On 216 internal test sentences with 500 reference entities, BiLSTM reached 91.92% entity-level micro F1 and Multinomial Naive Bayes reached 69.94%. I measured both scores before adding post-processing rules.

The [29-second demo](assets/ner-demo.mp4) shows how the application marks entities in an abstract about temulawak. The site also covers [chatbot intent classification](https://github.com/Rezaalfiah/chatbot-website), Fashion-MNIST classification and [inventory management](https://github.com/Rezaalfiah/Ujian-Pweb).

## Run locally

Open `index.html` in a browser. The site uses HTML, CSS and JavaScript with no installation or build step. DM Sans and Source Serif 4 load from Google Fonts when available.

To test over HTTP, serve a folder containing only `index.html`, `style.css`, `script.js` and `assets/`. From that folder run:

<<<<<<< HEAD

```bash
python -m http.server 8000 --bind 127.0.0.1
```

# Visit [localhost:8000](http://127.0.0.1:8000). The same public files can be deployed on GitHub Pages.

## Maintain the site

- `index.html` contains the profile, education, experience, contact links, CV link and video template.
- `script.js` defines `PORTFOLIO_DATA` and handles project filters, notes, the media player and certificate previews. Skills link to projects by ID. Keep `herbal-ner` in sync with the demo trigger.
- `style.css` controls the responsive layout, keyboard focus, motion preferences and light and dark themes.
- `assets/` contains the [public CV](assets/Reza_Alfiansyah_CV_Data_Analyst.pdf), the demo, its poster and the still used on the home page.

Before publishing, try the demo with the Analytics filter active, open a project from Skills and test the certificate previews on a phone. Check both themes and confirm that Escape closes the navigation menu and the certificate viewer.

## Certificates and privacy

Use a public credential URL when available. Otherwise, put only watermarked page images in `assets/certificates/previews/`. The Hacktiv8 preview displays the certificate first and both transcript pages below it.

The CV, phone number, watermarked previews and transcript grades are public once deployed. Visitors can save or capture these files. Watermarks identify copies but do not limit access.

Keep original certificate PDFs and unedited recordings outside the public folder. Git ignores `.private/` but a static server or manual upload can still expose it. Check before publishing:

```bash
git check-ignore -v .private/certificates/example.pdf
git status --short
```

## Contact

Reza Alfiansyah · +62 878-9950-0032 · [LinkedIn](https://www.linkedin.com/in/reza-alfiansyah-1310831b9/)
