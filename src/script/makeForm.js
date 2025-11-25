const form = document.createElement("form");
form.setAttribute("id", "survey-form");

const nameLabel = document.createElement("label");
nameLabel.textContent = "Nama: ";
const nameInput = document.createElement("input");
nameInput.setAttribute("type", "text");
nameInput.setAttribute("name", "nama");
nameInput.setAttribute("id", "nama");
nameInput.setAttribute("placeholder", "Masukan Nama");
nameInput.setAttribute("required", "");

const ageLabel = document.createElement("label");
ageLabel.textContent = "Umur: ";
const ageInput = document.createElement("input");
ageInput.setAttribute("type", "number");
ageInput.setAttribute("name", "age");
ageInput.setAttribute("id", "age");
ageInput.setAttribute("required", "");

const genderLabel = document.createElement("label");
genderLabel.textContent = "Jenis Kelamin: ";

const submitButton = document.createElement("button");
submitButton.setAttribute("type", "submit");
submitButton.textContent = "Submit";

form.appendChild(nameLabel);
form.appendChild(nameInput);
form.appendChild(document.createElement("br"));
form.appendChild(ageLabel);
form.appendChild(ageInput);
form.appendChild(document.createElement("br"));
form.appendChild(genderLabel);

const optionGender = [
  { value: "L", label: "L" },
  { value: "K", label: "K" },
];

optionGender.forEach((optionGender) => {
  const div = document.createElement("div");

  const input = document.createElement("input");
  input.type = "radio";
  input.name = "Jenis-Kelamin";
  input.value = optionGender.value;
  input.id = optionGender.value;

  const label = document.createElement("label");
  label.htmlFor = optionGender.value;
  label.textContent = optionGender.label;

  div.appendChild(input);
  div.appendChild(label);

  form.appendChild(div);
});

const categoryLabel = document.createElement("label");
categoryLabel.textContent = "Apakah anda perokok? ";
categoryLabel.setAttribute("for", "category");
form.appendChild(categoryLabel);

const select = document.createElement("select");
select.setAttribute("id", "selectedOption");
select.setAttribute("name", "selectedOption");

const optionCategory = [
  { value: "Ya", label: "Ya"},
  { value: "pilihan", label: "pilihan anda"},
  { value: "Tidak", label: "Tidak"}
];

optionCategory.forEach((optionCategory) => {
   const option = document.createElement("option");
    option.setAttribute("value", optionCategory.value);
    option.textContent = optionCategory.label;
    select.appendChild(option);
});

form.appendChild(select);

const unselected = select.options[1];
unselected.setAttribute("disabled", "");
unselected.setAttribute("selected", "selected")

select.appendChild(unselected);

form.appendChild(select)

form.appendChild(document.createElement("br"));

const brandLabel = document.createElement("label");
brandLabel.textContent = "Brand Rokok anda? ";
form.appendChild(brandLabel);

const optionBrand = [
  { value: "Gudang-garam", label: "Gudang garam" },
  { value: "Djarum", label: "Djarum" },
  { value: "Marlboro", label: "Marlboro" },
  { value: "Sampoerna", label: "Sampoerna" },
];

optionBrand.forEach((optionBrand) => {
  const div = document.createElement("div");

  const input = document.createElement("input");
  input.type = "checkbox";
  input.value = optionBrand.value;
  input.id = optionBrand.value;

  const label = document.createElement("label");
  label.htmlFor = optionBrand.value;
  label.textContent = optionBrand.label;

  div.appendChild(input);
  div.appendChild(label);

  form.appendChild(div);
});

form.appendChild(submitButton);

document.body.appendChild(form);
