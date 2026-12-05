
import React, { useEffect, useState } from "react";
import API from "../services/api";

function Pets() {
    const emptyForm = {
        name: "",
        species: "Dog",
        breed: "",
        age: "",
        gender: "Male",
        weight: "",
        ownerName: ""
    };

    const [pets, setPets] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [message, setMessage] = useState("");
    const [editingId, setEditingId] = useState(null);

    const fetchPets = async () => {
        try {
            const response = await API.get("/pets");
            setPets(response.data);
        } catch (error) {
            setMessage("Could not load pets. Please try again.");
        }
    };

    useEffect(() => {
        fetchPets();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const petData = {
            ...form,
            age: Number(form.age),
            weight: Number(form.weight)
        };

        try {
            if (editingId) {
                await API.put(`/pets/${editingId}`, petData);
                setMessage("Pet updated successfully! 🐾💕");
            } else {
                await API.post("/pets", petData);
                setMessage("New furry friend added! 🐶💕");
            }

            setForm(emptyForm);
            setEditingId(null);
            fetchPets();
        } catch (error) {
            setMessage(error.response?.data?.message || "Something went wrong.");
        }
    };

    const editPet = (pet) => {
        setForm({
            name: pet.name,
            species: pet.species,
            breed: pet.breed || "",
            age: pet.age,
            gender: pet.gender,
            weight: pet.weight,
            ownerName: pet.ownerName
        });

        setEditingId(pet._id);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const deletePet = async (id) => {
        if (!window.confirm("Are you sure you want to delete this pet?")) return;

        try {
            await API.delete(`/pets/${id}`);
            setMessage("Pet deleted successfully! 🐾");
            fetchPets();
        } catch (error) {
            setMessage("Could not delete pet.");
        }
    };

    const fieldStyle = {
        width: "100%",
        padding: "13px 15px",
        marginBottom: "14px",
        border: "1px solid #f0dce7",
        borderRadius: "12px",
        boxSizing: "border-box",
        background: "#fffafd",
        fontSize: "14px",
        outlineColor: "#d99bb8"
    };

    const buttonStyle = {
        border: "none",
        padding: "11px 19px",
        borderRadius: "20px",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "13px"
    };

    const petEmoji = (species) => {
        const emojis = {
            Dog: "🐶",
            Cat: "🐱",
            Bird: "🐦",
            Rabbit: "🐰",
            Other: "🐾"
        };
        return emojis[species] || "🐾";
    };

    const cardColors = [
        "#fff0f5",
        "#f2efff",
        "#fff5e9",
        "#eef8f3",
        "#fcefff",
        "#fff1ed"
    ];

    return (
        <div style={{
            padding: "35px",
            background: "linear-gradient(135deg, #fff7fa, #fff9f4, #f8f5ff)",
            minHeight: "100vh",
            fontFamily: "Arial",
            color: "#765767"
        }}>

            {/* Page heading */}
            <div style={{ marginBottom: "30px" }}>
                <p style={{
                    color: "#c17b9c",
                    fontWeight: "bold",
                    letterSpacing: "2px",
                    fontSize: "12px"
                }}>
                    YOUR LITTLE FAMILY
                </p>

                <h1 style={{
                    color: "#b65f86",
                    fontSize: "32px",
                    margin: "5px 0"
                }}>
                    🐾 My Pets
                </h1>

                <p style={{ color: "#987d8d", fontSize: "15px" }}>
                    Every little paw deserves lots of love and care! 💗
                </p>
            </div>

            {/* Welcome banner */}
            <div style={{
                background: "linear-gradient(110deg, #f7dce9, #e9e1ff)",
                borderRadius: "22px",
                padding: "25px 30px",
                marginBottom: "30px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "15px",
                boxShadow: "0 5px 18px #ead9e8"
            }}>
                <div>
                    <h2 style={{ color: "#9f587b", margin: "0 0 8px" }}>
                        Your furry friends live here! 🥰
                    </h2>
                    <p style={{ color: "#896c82", margin: 0 }}>
                        Keep all your adorable companions' details together.
                    </p>
                </div>
                <div style={{ fontSize: "55px" }}>🐶🐱</div>
            </div>

            {/* Add pet form */}
            <form onSubmit={handleSubmit} style={{
                background: "white",
                padding: "28px",
                borderRadius: "22px",
                maxWidth: "650px",
                marginBottom: "38px",
                boxShadow: "0 5px 20px #eedde6",
                border: "1px solid #f8e8ef"
            }}>
                <h2 style={{
                    color: "#b65f86",
                    marginTop: 0,
                    marginBottom: "8px"
                }}>
                    {editingId ? "✏️ Edit Pet Details" : "🎀 Add a New Pet"}
                </h2>

                <p style={{
                    color: "#a68b9b",
                    fontSize: "13px",
                    marginBottom: "22px"
                }}>
                    Tell us a little about your lovely companion.
                </p>

                <label>Pet Name *</label>
                <input name="name" placeholder="e.g. Bella"
                    value={form.name} onChange={handleChange}
                    required style={fieldStyle} />

                <label>Species</label>
                <select name="species" value={form.species}
                    onChange={handleChange} style={fieldStyle}>
                    <option>Dog</option>
                    <option>Cat</option>
                    <option>Bird</option>
                    <option>Rabbit</option>
                    <option>Other</option>
                </select>

                <label>Breed</label>
                <input name="breed" placeholder="e.g. Golden Retriever"
                    value={form.breed} onChange={handleChange}
                    style={fieldStyle} />

                <label>Age (years) *</label>
                <input name="age" type="number" min="0"
                    placeholder="Age in years" value={form.age}
                    onChange={handleChange} required style={fieldStyle} />

                <label>Gender</label>
                <select name="gender" value={form.gender}
                    onChange={handleChange} style={fieldStyle}>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>

                <label>Weight (kg)</label>
                <input name="weight" type="number" min="0" step="0.1"
                    placeholder="Weight in kg" value={form.weight}
                    onChange={handleChange} style={fieldStyle} />

                <label>Owner Name *</label>
                <input name="ownerName" placeholder="Your name"
                    value={form.ownerName} onChange={handleChange}
                    required style={fieldStyle} />

                <button type="submit" style={{
                    ...buttonStyle,
                    background: "#bd7195",
                    color: "white",
                    padding: "13px 25px",
                    fontSize: "14px"
                }}>
                    {editingId ? "💗 Save Changes" : "＋ Add Pet"}
                </button>

                {editingId && (
                    <button type="button" onClick={() => {
                        setEditingId(null);
                        setForm(emptyForm);
                        setMessage("");
                    }} style={{
                        ...buttonStyle,
                        marginLeft: "10px",
                        background: "#f4edf5",
                        color: "#986d91"
                    }}>
                        Cancel
                    </button>
                )}

                {message && (
                    <p style={{
                        color: "#b65f86",
                        fontWeight: "bold",
                        marginBottom: 0
                    }}>
                        {message}
                    </p>
                )}
            </form>

            {/* Pet cards */}
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "20px"
            }}>
                <div>
                    <h2 style={{ color: "#b65f86", margin: 0 }}>
                        My Lovely Companions 💕
                    </h2>
                    <p style={{ color: "#a68b9b", fontSize: "13px" }}>
                        All your registered pets in one place.
                    </p>
                </div>

                <div style={{
                    background: "#f5e6f0",
                    color: "#a65f83",
                    padding: "10px 17px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                    fontSize: "13px"
                }}>
                    🐾 {pets.length} {pets.length === 1 ? "Pet" : "Pets"}
                </div>
            </div>

            {pets.length === 0 ? (
                <div style={{
                    background: "white",
                    padding: "45px 20px",
                    textAlign: "center",
                    borderRadius: "22px",
                    boxShadow: "0 4px 15px #eedde6"
                }}>
                    <div style={{ fontSize: "55px" }}>🐶🐱</div>
                    <h3 style={{ color: "#b65f86" }}>
                        No pets added just yet!
                    </h3>
                    <p style={{ color: "#a68b9b" }}>
                        Add your first furry friend using the form above. 💗
                    </p>
                </div>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: "22px"
                }}>
                    {pets.map((pet, index) => (
                        <div key={pet._id} style={{
                            background: "white",
                            borderRadius: "22px",
                            overflow: "hidden",
                            boxShadow: "0 5px 18px #eadde7",
                            border: "1px solid #f5e8ef"
                        }}>
                            <div style={{
                                background: cardColors[index % cardColors.length],
                                padding: "24px",
                                textAlign: "center"
                            }}>
                                <div style={{ fontSize: "55px" }}>
                                    {petEmoji(pet.species)}
                                </div>
                                <h2 style={{
                                    color: "#a85f83",
                                    margin: "10px 0 5px"
                                }}>
                                    {pet.name}
                                </h2>
                                <span style={{
                                    background: "white",
                                    color: "#a47791",
                                    borderRadius: "20px",
                                    padding: "6px 13px",
                                    fontSize: "12px",
                                    fontWeight: "bold"
                                }}>
                                    {pet.species} · {pet.breed || "Lovely companion"}
                                </span>
                            </div>

                            <div style={{ padding: "20px" }}>
                                <p>🎂 <strong>Age:</strong> {pet.age} years</p>
                                <p>💗 <strong>Gender:</strong> {pet.gender}</p>
                                <p>⚖️ <strong>Weight:</strong> {pet.weight} kg</p>
                                <p>👩 <strong>Owner:</strong> {pet.ownerName}</p>

                                <div style={{
                                    display: "flex",
                                    gap: "9px",
                                    marginTop: "20px"
                                }}>
                                    <button onClick={() => editPet(pet)} style={{
                                        ...buttonStyle,
                                        flex: 1,
                                        background: "#eadff8",
                                        color: "#8966a4"
                                    }}>
                                        ✏️ Edit
                                    </button>

                                    <button onClick={() => deletePet(pet._id)} style={{
                                        ...buttonStyle,
                                        flex: 1,
                                        background: "#ffe4e9",
                                        color: "#c26b80"
                                    }}>
                                        🗑 Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <p style={{
                textAlign: "center",
                marginTop: "45px",
                color: "#bc8ca5",
                fontSize: "13px"
            }}>
                Made with love for every little paw 🐾💕
            </p>
        </div>
    );
}

export default Pets;
