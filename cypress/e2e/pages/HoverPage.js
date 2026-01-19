class HoverPage{

    get lblMouseOverMe(){
        return cy.get('#mouse_over');
    }

     /**
     * Hace hover sobre la imagen y retorna el texto visible
     */
     getHoverTitleText() {
        return this.lblMouseOverMe
            .trigger('mouseover')
            .invoke('text');
    }

   
               
}
export default HoverPage;