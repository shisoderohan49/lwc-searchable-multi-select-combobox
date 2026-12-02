# LWC - Searchable Multi-Select Combobox

A reusable Salesforce Lightning Web Component for searching and selecting multiple options from a dropdown.   
Selected values appear as removable pills, and users can clear individual selections or all selections at once.  

## Overview 

```html
<c-searchable-multi-select-combobox 
 label="City Selection" 
 input-placeholder="Search by City Name"
 options={options} 
 selected-values={selectedValues} 
>
</c-searchable-multi-select-combobox>
```

### Select Multiple Options from dropdown
  
<p align="center">
    <img src="assets/overview.gif" alt="overview" width="600">
</p>
  
### Clear Selections by clicking on selected items in dropdown
  
<p align="center">
    <img src="assets/clear-from-dropdown.gif" alt="clear-from-dropdown" width="600">
</p>

**OR**
  
### Clear Selections by removing the items from the pill container
  
<p align="center">
    <img src="assets/clear-from-pill-container.gif" alt="clear-from-dropdown" width="800">
</p>
  
**OR** 
  
### Clear all selections by clicking on Clear button
  
<p align="center">
    <img src="assets/clear-all-selections.gif" alt="clear-from-dropdown" width="800">
</p>
  
## Variants 

### Selected Items show a check mark in the Dropdown - Default

<p align="center">
    <img src="assets/default-selection.gif" alt="default" width="600">
</p>

### Selected Items are hidden in the Dropdown
Selected Items can be hidden upon selection in the dropdown by adding `hide-selected-items` attribute to the component
```html
<c-searchable-multi-select-combobox 
 label="City Selection" 
 input-placeholder="Search by City Name"
 options={options} 
 selected-values={selectedValues} 
 hide-selected-items
>
</c-searchable-multi-select-combobox>
```

<p align="center">
    <img src="assets/hide-selected-items-variant.gif" alt="hide-selected-items" width="600">
</p>

## Usage

### Parameter List
  
| Name              | Default | Required | Description                      |
|-------------------|---------|----------|----------------------------------|
| label             |         | true     | Label for search input           |
| input-placeholder |         |          | Placeholder for search input     |
| options           | empty array | true     | Array of objects<br/>```[{label: 'New York',value: 'New_York',meta: ['United States', 'AMER']},{label: 'Toronto',value: 'Toronto',meta: ['Canada', 'AMER']},{label: 'Sao Paulo',value: 'Sao_Paulo',meta: ['Brazil', 'AMER']}]```.<br/>`label` and `value` are required.<br/>`meta` property is an array of help text user wants to give below the option label. |
| selected-values   | empty array | false    | Array of string.<br/>`['New_York','Mumbai']`<br/>The String in the array should match atleast one option's value property|
  
### Component Public Methods
   
`setSelectedValues()` -  
sets selected-values property of the component..  
   
`getSelectedValues()` -  
returns array of the selected values (`selected-values` property).  

`getSelectedOptions()` -  
return array of the selected options with all their properties (the whole object from `options` array).   
  
`clearSelection()` -  
clears all selected values.

### Events

Everytime the user selects a option or de-selects a option from either the dropdown, pill-container or by clicking on the `Clear` button  
an `itemselect` event is fired whose detail property contains array of selected values.   
Handle the event by assigning a handler method from the parent container component.

```html
<c-searchable-multi-select-combobox 
 label="City Selection" 
 input-placeholder="Search by City Name"
 options={options} 
 selected-values={selectedValues} 
 hide-selected-items
 onitemselect={handleItemSelect}
>
</c-searchable-multi-select-combobox>
```

```js
handleItemSelect(event){
    let selections = event.detail;
    selections.forEach(element => console.log(element));
    /*
    New_York
    Toronto
    Sydney
    */
}
```