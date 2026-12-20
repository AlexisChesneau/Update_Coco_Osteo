// Cartes « Pourquoi faire appel à un ostéopathe ? » générées depuis data.json
fetch('./data/data.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('animals-container');

    data.forEach(animal => {
      const div = document.createElement('div');
      div.classList.add('animal');
      // photo plus large que haute : la carte lui laisse plus de place
      div.classList.toggle('animal--landscape', animal.width > animal.height);

      const contentDiv = document.createElement('div');
      contentDiv.classList.add('animal-content');

      const h3 = document.createElement('h3');
      h3.textContent = animal.h3;
      contentDiv.appendChild(h3);

      const ul = document.createElement('ul');
      animal.liste.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = item;
        li.style.setProperty('--i', index);
        ul.appendChild(li);
      });
      contentDiv.appendChild(ul);

      div.appendChild(contentDiv);

      const img = document.createElement('img');
      img.src = animal.img;
      img.alt = animal.h3;
      img.width = animal.width;
      img.height = animal.height;
      img.loading = 'lazy';
      img.decoding = 'async';
      div.appendChild(img);

      container.appendChild(div);
      if (window.revealOnScroll) window.revealOnScroll(div);
    });
  })
  .catch(err => console.error('Erreur de chargement JSON :', err));
