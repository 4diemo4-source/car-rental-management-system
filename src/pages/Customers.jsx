
import { useState, useEffect } from "react";

import {
    getCustomers,
    createCustomer
} from "../services/customerService";
function Customers() {
    const [customers, setCustomers] = useState([]);
    useEffect(() => {
        async function loadCustomers() {
            try {
                const data = await getCustomers();
                setCustomers(data);
            } catch (error) {
                console.error(error);
                alert("Could not load customers from the server.");
            }
        }

        loadCustomers();
    }, []);

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: ""
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }


    async function handleSubmit(event) {
        event.preventDefault();

        if (editingId !== null) {
            alert("Update will be connected later.");
            return;
        }

        try {
            const savedCustomer = await createCustomer({
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phone
            });

            setCustomers(previousCustomers => [
                ...previousCustomers,
                savedCustomer
            ]);

            resetForm();

            alert("Customer registered successfully!");

        } catch (error) {
            console.error("Error saving customer:", error);
            alert("Failed to register customer.");
        }
    }


    function handleEdit(customer) {
        setFormData({
            firstName: customer.firstName,
            lastName: customer.lastName,
            email: customer.email,
            phone: customer.phone
        });

        setEditingId(customer.customerId);
        setShowForm(true);
    }

    function handleDelete(customerId) {
        setCustomers(
            customers.filter(
                customer => customer.customerId !== customerId
            )
        );
    }

    function resetForm() {
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            phone: ""
        });

        setEditingId(null);
        setShowForm(false);
    }

    return (
        <div className="customers-page">

            <div className="page-heading">
                <div>
                    <h2>Customers</h2>
                    <p>Manage your registered customers.</p>
                </div>

                <button
                    className="add-button"
                    onClick={() => {
                        resetForm();
                        setShowForm(true);
                    }}
                >
                    + Add Customer
                </button>
            </div>

            {showForm && (
                <form className="customer-form" onSubmit={handleSubmit}>
                    <h3>
                        {editingId !== null ? "Edit Customer" : "New Customer"}
                    </h3>

                    <input
                        name="firstName"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="lastName"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" className="add-button">
                        {editingId !== null ? "Save Changes" : "Save Customer"}
                    </button>

                    <button
                        type="button"
                        className="delete-button"
                        onClick={resetForm}
                    >
                        Cancel
                    </button>
                </form>
            )}

            <div className="customer-table">
                <table>
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {customers.map(customer => (
                        <tr key={customer.customerId}>
                            <td>{customer.customerId}</td>
                            <td>{customer.firstName}</td>
                            <td>{customer.lastName}</td>
                            <td>{customer.email}</td>
                            <td>{customer.phone}</td>

                            <td>
                                <button
                                    className="add-button"
                                    onClick={() => handleEdit(customer)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() => handleDelete(customer.customerId)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default Customers;
