import React from "react";
import { CategoryFormData } from "../types";
import { TextField, Button } from "../vibes";
import { useCategoryForm } from "../hooks/useCategoryForm";

interface CategoryFormProps {
    initialData?: Partial<CategoryFormData>;
    onSubmit: (data: CategoryFormData) => Promise<void>;
    onCancel?: () => void;
    submitLabel?: string;
}

export default function CategoryForm({
    initialData,
    onSubmit,
    onCancel,
    submitLabel = "Add Expense Category"
}: CategoryFormProps) {
    const { formData, errors, isSubmitting, handleChange, handleSubmit } = useCategoryForm({
        initialData,
        onSubmit,
    })

    const formStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
    }

    const buttonGroupStyle: React.CSSProperties = {
        display: "flex",
        gap: "0.5rem",
        marginTop: "0.5rem",
    }

    return (
        <form style={formStyle} onSubmit={handleSubmit}>
            <TextField
                label="Name"
                placeholder="e.g. Food, Transport, Healthcare"
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                error={errors.name}
                fullWidth
                required
            />

            <div style={buttonGroupStyle}>
                <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    fullWidth
                >
                    {isSubmitting ? "Submitting..." : submitLabel}
                </Button>
                {onCancel && (
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </Button>
                )}
            </div>
        </form>
    )
}
