class BrokenImagesPage{

    get mainTitle(){
        return cy.get('h1[itemprop="headline"]')
; 
    }

    getMainTitle() {
        return this.mainTitle;
    }

    
get urlForAllImages(){
    return cy.get('div > div > img')
}


  getBrokenImagesCount() {
  let brokenCount = 0;
  return this.urlForAllImages.then(($imgs) => {
    $imgs.each((index, img) => {
      const alt = img.getAttribute('alt');
      const src = img.getAttribute('src');
      if (alt && alt.toLowerCase().includes('broken')) {
        brokenCount++;
        cy.log(`🧩 Imagen rota detectada: ${src}`);
      }
    });
    cy.log(`❌ Total imágenes rotas: ${brokenCount}`);
    return cy.wrap(brokenCount);
  });
}

    
               
}
export default BrokenImagesPage;