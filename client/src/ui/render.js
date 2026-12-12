import { getConditionClass } from "../utils/helpers.js";

export function renderEquipmentList(equipmentList) {
  const tableBody = document.querySelector("#equipment-table-body");
  const emptyState = document.querySelector("#empty-state");

  tableBody.replaceChildren();

  if (equipmentList.length === 0) {
    emptyState.hidden = false;

    return;
  }

  emptyState.hidden = true;

  equipmentList.forEach((equipment) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = equipment.name;

    const categoryCell = document.createElement("td");
    categoryCell.textContent = equipment.category?.name || "-";

    const quantityCell = document.createElement("td");
    quantityCell.textContent = String(equipment.quantity);

    const conditionCell = document.createElement("td");

    const conditionBadge = document.createElement("span");
    conditionBadge.className = `status-badge ${getConditionClass(equipment.condition)}`;
    conditionBadge.textContent = equipment.condition;

    conditionCell.appendChild(conditionBadge);

    const locationCell = document.createElement("td");
    locationCell.textContent = equipment.location;

    const actionCell = document.createElement("td");

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "btn-icon btn-edit";
    editButton.textContent = "Edit";
    editButton.dataset.action = "edit";
    editButton.dataset.id = equipment.id;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn-icon btn-delete";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = equipment.id;

    actionCell.append(editButton, deleteButton);

    row.append(
      nameCell,
      categoryCell,
      quantityCell,
      conditionCell,
      locationCell,
      actionCell,
    );

    tableBody.appendChild(row);
  });
}

export function showToast(message, type = "success") {
  const toastContainer = document.querySelector("#toast-container");

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

export function setLoadingState(isLoading) {
  const loadingIndicator = document.querySelector("#loading-indicator");
  const submitButton = document.querySelector("#submit-btn");

  loadingIndicator.hidden = !isLoading;
  submitButton.disabled = isLoading;
}
