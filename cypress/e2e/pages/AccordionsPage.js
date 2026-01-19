class AccordionsPage{

    get arrowToExpand(){
        return cy.get("[class='wp-block-coblocks-accordion-item__title']"); 
    }

    selectTheArrowToExpand(){
        this.arrowToExpand.click();
       
    }
    
    get titleFromExpandArrow(){
        return cy.get("div[class='wp-block-coblocks-accordion-item__content'] p")
    }

    showExpandTitle() {
        return this.titleFromExpandArrow.invoke('text');
    }
      
               
}
export default AccordionsPage;