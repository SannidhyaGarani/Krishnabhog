
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../../services/productService";
import { uploadImageToCloudinary } from "../../utils/cloudinary";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit, Trash2, X, Check, XCircle } from "lucide-react";

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

  const watchedAvailable = watch("available", true);

  useEffect(() => {
    const unsubscribe = getProducts((data) => setProducts(data));
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (editingProduct) {
      setValue("name", editingProduct.name || "");
      setValue("category", editingProduct.category || "");
      setValue("description", editingProduct.description || "");
      setValue("price", editingProduct.price || 0);
      setValue("imageUrl", editingProduct.imageUrl || "");
      setValue("available", editingProduct.available !== false ? true : false);
      setImagePreview(editingProduct.imageUrl || null);
    } else {
      setValue("available", true);
    }
  }, [editingProduct, setValue]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      let imageUrl = data.imageUrl;
      if (data.image && data.image[0]) {
        imageUrl = await uploadImageToCloudinary(data.image[0]);
      }

      const productData = {
        name: data.name,
        category: data.category,
        description: data.description,
        price: Number(data.price),
        imageUrl,
        available: data.available !== false ? true : false,
      };

      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
        toast.success("Product updated successfully!");
      } else {
        await addProduct(productData);
        toast.success("Product added successfully!");
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      reset();
      setImagePreview(null);
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(id);
        toast.success("Product deleted successfully!");
      } catch (error) {
        toast.error("Failed to delete product");
      }
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Products</h1>
          <p className="text-slate-500 mt-2">Manage your Thali menu</p>
        </div>
        <button
          onClick={() => {
            setEditingProduct(null);
            reset();
            setImagePreview(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0F5E2F] to-[#168a42] text-white font-semibold rounded-xl shadow-lg shadow-[#0F5E2F]/30 hover:shadow-[#0F5E2F]/50 hover:-translate-y-1 transition-all"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      <div className="bg-white/80 backdrop-blur-lg rounded-2xl border border-slate-200 shadow-lg p-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-96 px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl border border-slate-200 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-48 bg-slate-100">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <span className="text-6xl">🍛</span>
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  {product.available ? (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold flex items-center gap-1">
                      <Check size={12} />
                      Available
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold flex items-center gap-1">
                      <XCircle size={12} />
                      Not Available
                    </span>
                  )}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-slate-800 line-clamp-1">
                    {product.name}
                  </h3>
                  <span className="text-lg font-bold text-[#0F5E2F]">
                    ₹{product.price}
                  </span>
                </div>
                <p className="text-sm text-slate-500 mb-1">{product.category}</p>
                <p className="text-sm text-slate-400 line-clamp-2 mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">🍛</p>
          <h3 className="text-xl font-semibold text-slate-700 mb-2">No products found</h3>
          <p className="text-slate-500">Add your first Thali to get started</p>
        </div>
      )}

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">
                  {editingProduct ? "Edit Product" : "Add Product"}
                </h2>
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingProduct(null);
                    reset();
                    setImagePreview(null);
                  }}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
                    placeholder="e.g., Deluxe Thali"
                    {...register("name", { required: "Product name is required" })}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Category
                    </label>
                    <select
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
                      {...register("category", { required: "Category is required" })}
                    >
                      <option value="">Select category</option>
                      <option value="Thali">Thali</option>
                      <option value="Snacks">Snacks</option>
                      <option value="Desserts">Desserts</option>
                      <option value="Beverages">Beverages</option>
                    </select>
                    {errors.category && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.category.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Price (₹)
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
                      placeholder="0"
                      {...register("price", { required: "Price is required" })}
                    />
                    {errors.price && (
                      <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="available"
                    {...register("available")}
                    className="w-5 h-5 text-[#0F5E2F] rounded focus:ring-[#0F5E2F]"
                  />
                  <label
                    htmlFor="available"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Available
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Description
                  </label>
                  <textarea
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all resize-none"
                    rows="3"
                    placeholder="Product description..."
                    {...register("description")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Product Image
                  </label>
                  <div className="flex flex-col gap-4">
                    {imagePreview && (
                      <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-slate-200">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="w-full px-4 py-3 rounded-xl border border-dashed border-slate-300 hover:border-[#0F5E2F] transition-colors cursor-pointer"
                      {...register("image")}
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      setEditingProduct(null);
                      reset();
                      setImagePreview(null);
                    }}
                    className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#0F5E2F] to-[#168a42] text-white font-semibold rounded-xl shadow-lg shadow-[#0F5E2F]/30 hover:shadow-[#0F5E2F]/50 transition-all disabled:opacity-60"
                  >
                    {loading ? "Saving..." : "Save"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductManagement;
