import { LightningElement, api } from 'lwc';

export default class SearchableMultiSelectCombobox extends LightningElement {
    @api label;
    @api options = [];
    @api selectedValues = [];
    @api inputPlaceholder;
    @api hideSelectedItems = false;
    textInput = null;
    isExpanded = false;
    interactingWithDropdown = false;
    
    handleUserInput(event){
        this.textInput = event.target.value;
    }

    get items(){
        let result = [];
        for(let value of this.selectedValues){
            const option = this.options.find(opt => opt.value === value);
            if(option){
                result.push({
                    label: option.label,
                    value: option.value
                });
            }
        }
        return result;
    }

    get filteredOptions(){
        let result = [...this.options];
        if(!this.hideSelectedItems){
            result = result.map(option => ({
                ...option,
                selected: this.selectedValues.includes(option.value)
            }));
        }else{
            result = result.filter(option => !this.selectedValues.includes(option.value));
        }
        
        if(this.textInput != '' && this.textInput != null && this.textInput != undefined){
            result = result.filter(option => option.label.toLowerCase().includes(this.textInput.toLowerCase()));
        }
        return result;
    }

    handleOptionMouseDown(event) {
        event.preventDefault();
    }

    handleDropdownPointerDown(){
        this.interactingWithDropdown = true;
    }

    handleDropdownPointerUp(){
        this.interactingWithDropdown = false;

        if (this.template.querySelector('.slds-is-open')) {
            this.template.querySelector('input').focus();
        }
    }

    handleOptionClick(event){
        const value = event.currentTarget.dataset.value;
        if(!this.hideSelectedItems && this.selectedValues.includes(value)){
            this.selectedValues = this.selectedValues.filter(item => item !== value);
            this.selectedValues = [...this.selectedValues];
            return;
        }else{
            const selectedOption = this.options.find(option => option.value === value);
            if(selectedOption){
                this.selectedValues = [...this.selectedValues, selectedOption.value];
            }
        }

        this.fireEvent();
    }

    handlePillExpansion(event){
        this.isExpanded = true;
    }

    handleRemove(event){
        const value = event.detail.item.value;
        this.selectedValues = this.selectedValues.filter(item => item !== value);
        this.selectedValues = [...this.selectedValues];

        this.fireEvent();
    }

    handleClearSelectedValues(){
        this.selectedValues = [];
        this.fireEvent();
    }

    openDropdown(){
        let element = this.template.querySelector('.slds-dropdown-trigger');
        if(!element.classList.contains('slds-is-open') && this.filteredOptions.length > 0){
            this.template.querySelector('.slds-dropdown-trigger').classList.add('slds-is-open');
        }
    }

    closeDropdown(){
        if(this.interactingWithDropdown){
            return;
        }

        let element = this.template.querySelector('.slds-dropdown-trigger');
        if(element.classList.contains('slds-is-open')){
            element.classList.remove('slds-is-open');
        }
    }

    fireEvent(){
        this.dispatchEvent(new CustomEvent("itemselect",{
            detail: [...this.selectedValues]
        }))
    }

    @api 
    setSelectedValues(values){
        this.selectedValues = [...values];
    }

    @api
    getSelectedValues(){
        return [...this.selectedValues];
    }

    @api 
    getSelectedOptions(){
        return [...this.options.filter(option => this.selectedValues.includes(option.value))];
    }

    @api
    clearSelection(){
        this.selectedValues = [];
    }
}