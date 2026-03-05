import {useState} from 'react'
import { CategoryFormData } from '../types';

interface UseCategoryFormProps {
    initialData?: Partial<CategoryFormData>;
    onSubmit: (data: CategoryFormData) => Promise<void>;
}

export const useCategoryForm = ({initialData, onSubmit}: UseCategoryFormProps) => {
    const [formData, setFormData] = useState({
        name: initialData?.name || ''
    })

    const [errors, setErrors] = useState<Partial<CategoryFormData>>({})
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

    const handleChange = (field: keyof CategoryFormData, value: string) => {
        setFormData(prev => ({...prev, [field]: value}))

        if (errors[field]) {
            setErrors(prev => ({...prev, [field]: undefined}))
        }
    }

    const validateForm = (): boolean => {
        const newErrors: Partial<CategoryFormData> = {}

        if (!formData.name.trim()) {
            newErrors.name = "Category name is required"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        setIsSubmitting(true)

        try {
            await onSubmit(formData)

            setFormData({name: ''})
            setErrors({})
        } catch (error) {
            console.log('ERRORS', error)
        } finally {
            setIsSubmitting(false)
        }
    }

    const resetForm = () => {
        setFormData({name: initialData?.name || ''})
        setErrors({})
    }

    return {
        formData,
        errors,
        isSubmitting,
        handleChange,
        handleSubmit,
        resetForm
    }
}