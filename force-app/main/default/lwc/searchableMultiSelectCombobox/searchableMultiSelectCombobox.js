import { LightningElement, api } from 'lwc';

export default class SearchableMultiSelectCombobox extends LightningElement {
    @api label;
    @api options;

    isExpanded = false;
    @api selectedValues;

    get filteredOptions(){
        return options.filter(option => !this.selectedValues.map(item => item.value).includes(option.value));
    }

    handleOptionSelect(event){
        const value = event.target.dataset.value;
        const selectedOption = this.options.find(option => option.value === value);
        if(selectedOption){
            this.selectedValues = [...this.selectedValues, selectedOption];
        }
    }

    handlePillExpansion(event){
        this.isExpanded = true;
    }

    handleRemove(event){
        const index = event.detail.index;
        this.selectedValues = [...this.selectedValues.slice(0, index), ...this.selectedValues.slice(index + 1)];
    }
}