export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  
  useEffect(() => {
    fetch('/api/admin/orders').then(res => res.json()).then(setOrders);
  }, []);
  
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid gap-4">
        {orders.map(order => (
          <div key={order.id} className="p-6 bg-white rounded-xl shadow-lg">
            <div>Order: {order.id}</div>
            <div>Fabric: <span style={{backgroundColor: order.fabric}} className="w-6 h-6 inline-block rounded"></span></div>
            <div>Price: ₹{order.price}</div>
            <button className="ml-4 bg-green-500 text-white px-4 py-1 rounded">Ship</button>
          </div>
        ))}
      </div>
    </div>
  );
}
