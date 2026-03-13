import React, { useEffect, useState, useRef } from "react";
import { Product } from "../types";
import { Edit, Plus, Trash2, X, Upload, Image as ImageIcon, ShoppingBag, Box, Calendar, User as UserIcon, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    address: string;
    phone: string;
    city: string;
    zipCode: string;
  };
  items: any[];
  total: number;
  date: string;
  status: string;
}

export const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "", price: 0, image: "" });
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!localStorage.getItem("adminToken")) {
      navigate("/login");
      return;
    }
    fetchProducts();
    fetchOrders();
  }, [navigate]);

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  };

  const fetchOrders = async () => {
    const res = await fetch("/api/orders");
    const data = await res.json();
    setOrders(data.sort((a: Order, b: Order) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        fetchOrders();
      }
    } catch (error) {
      console.error("Error updating order status:", error);
    }
  };

  const deleteOrder = (orderId: string) => {
    setOrderToDelete(orderId);
    setIsDeleteModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // Increased to 5MB since we increased server limit
        alert("La imagen es demasiado grande. Por favor elige una de menos de 5MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
      // Reset input value so the same file can be selected again
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingProduct ? `/api/products/${editingProduct.id}` : "/api/products";
    const method = editingProduct ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      alert(`Error al guardar el producto: ${errorData.error || "Error desconocido"}`);
      return;
    }

    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData({ name: "", description: "", price: 0, image: "" });
    fetchProducts();
  };

  const handleDeleteClick = (id: string) => {
    setProductToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (productToDelete) {
      await fetch(`/api/products/${productToDelete}`, { method: "DELETE" });
      setProductToDelete(null);
      fetchProducts();
    } else if (orderToDelete) {
      await fetch(`/api/orders/${orderToDelete}`, { method: "DELETE" });
      setOrderToDelete(null);
      fetchOrders();
    }
    setIsDeleteModalOpen(false);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
    });
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <h1 className="text-4xl font-display font-bold">PANEL DE <span className="text-tecnova-yellow">CONTROL</span></h1>
        
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          <button 
            onClick={() => setActiveTab("products")}
            className={`px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${activeTab === "products" ? "bg-tecnova-yellow text-black" : "text-white/40 hover:text-white"}`}
          >
            <Box className="w-4 h-4" />
            Productos
          </button>
          <button 
            onClick={() => setActiveTab("orders")}
            className={`px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${activeTab === "orders" ? "bg-tecnova-yellow text-black" : "text-white/40 hover:text-white"}`}
          >
            <ShoppingBag className="w-4 h-4" />
            Pedidos
          </button>
        </div>
      </div>

      {activeTab === "products" ? (
        <div className="space-y-8">
          <div className="flex justify-end">
            <button
              onClick={() => {
                setEditingProduct(null);
                setFormData({ name: "", description: "", price: 0, image: "" });
                setIsModalOpen(true);
              }}
              className="px-6 py-3 bg-tecnova-yellow text-black font-bold rounded-xl flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <Plus className="w-5 h-5" />
              Nuevo Producto
            </button>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-white/5 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 font-display font-bold text-sm uppercase tracking-wider">Imagen</th>
                  <th className="px-6 py-4 font-display font-bold text-sm uppercase tracking-wider">Nombre</th>
                  <th className="px-6 py-4 font-display font-bold text-sm uppercase tracking-wider">Precio</th>
                  <th className="px-6 py-4 font-display font-bold text-sm uppercase tracking-wider text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                    </td>
                    <td className="px-6 py-4 font-medium">{product.name}</td>
                    <td className="px-6 py-4 font-mono text-tecnova-yellow">${product.price.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button onClick={() => openEditModal(product)} className="p-2 hover:bg-white/10 rounded-lg text-white/60 hover:text-tecnova-yellow transition-colors">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button onClick={() => handleDeleteClick(product.id)} className="p-2 hover:bg-white/10 rounded-lg text-white/60 hover:text-red-500 transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center space-y-4">
              <ShoppingBag className="w-12 h-12 text-white/10 mx-auto" />
              <p className="text-white/40 font-bold uppercase tracking-widest">No hay pedidos registrados</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {orders.map((order) => (
                <div key={order.id} className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                  <div className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between gap-4 bg-white/5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-tecnova-yellow/20 rounded-xl flex items-center justify-center">
                        <ShoppingBag className="w-6 h-6 text-tecnova-yellow" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Pedido #{order.id.slice(-6)}</p>
                        <div className="flex items-center gap-3">
                          <p className="font-display font-bold text-lg">{order.customer.name}</p>
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                            order.status === "Enviado" ? "bg-green-500/20 text-green-500" : "bg-tecnova-yellow/20 text-tecnova-yellow"
                          }`}>
                            {order.status || "Pendiente"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-2 text-white/60">
                        <Calendar className="w-4 h-4" />
                        {new Date(order.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2 text-white/60">
                        <UserIcon className="w-4 h-4" />
                        {order.customer.email}
                      </div>
                      <div className="flex items-center gap-2 text-tecnova-yellow font-mono font-bold">
                        Total: ${order.total.toLocaleString()}
                      </div>
                      <div className="flex gap-2 ml-4">
                        {order.status !== "Enviado" && (
                          <button 
                            onClick={() => updateOrderStatus(order.id, "Enviado")}
                            className="px-3 py-1.5 bg-green-500 text-white text-xs font-bold rounded-lg hover:bg-green-600 transition-colors flex items-center gap-1"
                          >
                            Marcar Enviado
                          </button>
                        )}
                        <button 
                          onClick={() => deleteOrder(order.id)}
                          className="p-1.5 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                          title="Eliminar Pedido"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        Dirección de Envío
                      </h4>
                      <div className="text-sm text-white/80 space-y-1">
                        <p>{order.customer.address}</p>
                        <p>{order.customer.city}, {order.customer.zipCode}</p>
                        <p className="text-white/40">Tel: {order.customer.phone}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
                        <Box className="w-3 h-3" />
                        Productos
                      </h4>
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-sm">
                            <span className="text-white/80">{item.name} x{item.quantity}</span>
                            <span className="font-mono text-tecnova-yellow">${(item.price * item.quantity).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-tecnova-black border border-white/10 w-full max-w-lg rounded-3xl p-8 space-y-6 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-white/40 hover:text-white">
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-display font-bold">
              {editingProduct ? "Editar" : "Añadir"} <span className="text-tecnova-yellow">Producto</span>
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Nombre</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Descripción</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none h-24 resize-none"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Precio ($)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Imagen del Producto</label>
                  <div className="flex gap-4">
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 h-32 bg-white/5 border border-white/10 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-colors group relative overflow-hidden"
                    >
                      {formData.image ? (
                        <>
                          <img src={formData.image} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                          <div className="relative z-10 flex flex-col items-center">
                            <Upload className="w-6 h-6 text-tecnova-yellow mb-2" />
                            <span className="text-[10px] font-bold uppercase">Cambiar Imagen</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-white/20 group-hover:text-tecnova-yellow transition-colors mb-2" />
                          <span className="text-[10px] font-bold uppercase text-white/40">Subir desde equipo</span>
                        </>
                      )}
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        accept="image/*" 
                        className="hidden" 
                      />
                    </div>
                    <div className="w-32 h-32 bg-white/5 border border-white/10 rounded-xl flex flex-col items-center justify-center p-2">
                      <label className="text-[10px] font-bold uppercase text-white/40 mb-2">O pega URL</label>
                      <input
                        type="text"
                        placeholder="https://..."
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        className="w-full px-2 py-2 bg-black/40 border border-white/10 rounded-lg text-[10px] outline-none focus:border-tecnova-yellow"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <button type="submit" className="w-full py-4 bg-tecnova-yellow text-black font-bold rounded-xl mt-4">
                {editingProduct ? "Guardar Cambios" : "Crear Producto"}
              </button>
            </form>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="bg-tecnova-black border border-white/10 w-full max-w-md rounded-3xl p-8 space-y-6 text-center">
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto">
              <Trash2 className="w-10 h-10 text-red-500" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-display font-bold">¿Eliminar <span className="text-red-500">{productToDelete ? "Producto" : "Pedido"}</span>?</h2>
              <p className="text-white/40">Esta acción no se puede deshacer. El {productToDelete ? "producto" : "pedido"} será eliminado permanentemente.</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setProductToDelete(null);
                  setOrderToDelete(null);
                }}
                className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 py-4 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
