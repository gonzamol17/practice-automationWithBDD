class GesturePage{

    get moveElementTo(){
        return cy.get('#moveMeHeader'); 
    }

    dragTheElementAndDropThisPlace(){
       this.moveElementTo
      .trigger('mousedown', { which: 1 })
      .trigger('mousemove', { clientX: 700, clientY: 100 })
      .trigger('mouseup', { force: true })

      }

    get boxFrom(){
        return cy.get('#div1'); 
    }

    get boxTo(){
        return cy.get('#div2'); 
    }

    dragFromAndDropTo(){
        const dataTransfer = new DataTransfer();

        this.boxFrom
            .trigger('dragstart', { dataTransfer });

        this.boxTo
            .trigger('drop', { dataTransfer });

        this.boxFrom
            .trigger('dragend', { dataTransfer });
    }

    get draggableItem(){
        return cy.get('#dragMe'); 
    }

    checkIfTheDragAndDropItsOk(){
        this.boxTo.find('#dragMe').should('exist'); 
    } 



    
               
}
export default GesturePage;