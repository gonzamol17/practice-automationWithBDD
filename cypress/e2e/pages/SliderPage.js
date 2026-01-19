class SliderPage{

    get sliderOption(){
        return cy.get('#slideMe');
    }

    get lblValueFromSlider(){
        return cy.get('span#value');
    }

    setSliderValue(value) {
    this.sliderOption.then($slider => {
      const valueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value"
      ).set;

      valueSetter.call($slider[0], value);
    })
    .trigger("change");
    }

    getSliderValue() {
        return this.sliderOption.invoke("val");
    }
    
    


              
}
export default SliderPage;