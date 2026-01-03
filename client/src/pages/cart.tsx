import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, CreditCard, Shield } from "lucide-react";
import MobileLayout from "@/components/mobile-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";

interface CartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: string;
    imageUrl?: string;
    stockQuantity: number;
  };
}

export default function Cart() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Fetch cart items
  const { data: cartItems = [] } = useQuery<CartItem[]>({
    queryKey: ["/api/cart"],
  });

  // Update cart item quantity
  const updateQuantityMutation = useMutation({
    mutationFn: async ({ cartItemId, quantity }: { cartItemId: string; quantity: number }) => {
      const response = await fetch(`/api/cart/${cartItemId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      });
      if (!response.ok) throw new Error('Failed to update quantity');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  // Remove item from cart
  const removeItemMutation = useMutation({
    mutationFn: async (cartItemId: string) => {
      const response = await fetch(`/api/cart/${cartItemId}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to remove item');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  // Create order
  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });
      if (!response.ok) throw new Error('Failed to create order');
      return response.json();
    },
    onSuccess: (data) => {
      // Handle payment integration here
      if (data.paymentOrder) {
        handlePayment(data);
      }
    },
  });

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (parseFloat(item.product.price) * item.quantity), 0);
  const tax = subtotal * 0.18; // 18% GST
  const shipping = subtotal > 1000 ? 0 : 100; // Free shipping above ₹1000
  const total = subtotal + tax + shipping;

  const handleQuantityChange = (cartItemId: string, newQuantity: number) => {
    if (newQuantity > 0) {
      updateQuantityMutation.mutate({ cartItemId, quantity: newQuantity });
    } else {
      removeItemMutation.mutate(cartItemId);
    }
  };

  const handleCheckout = () => {
    if (!user) {
      // Redirect to login
      return;
    }

    setIsCheckingOut(true);
    
    // For demo purposes, using a simple address
    const orderData = {
      shippingAddress: "123 Wellness Street, Mindful City, MC 12345",
      billingAddress: "123 Wellness Street, Mindful City, MC 12345",
      paymentMethod: "razorpay",
      notes: "Wellness products order"
    };

    createOrderMutation.mutate(orderData);
  };

  const handlePayment = (orderData: any) => {
    // Initialize Razer Pay
    const options = {
      key: orderData.paymentKey,
      amount: orderData.paymentOrder.amount,
      currency: orderData.paymentOrder.currency,
      name: "CalmConnect Wellness",
      description: "Wellness Products",
      order_id: orderData.paymentOrder.id,
      handler: function (response: any) {
        // Verify payment
        verifyPayment(orderData.order.id, response);
      },
      prefill: {
        name: user?.name || "",
        email: user?.email || "",
      },
      theme: {
        color: "#3B82F6"
      }
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  const verifyPayment = async (orderId: string, paymentResponse: any) => {
    try {
      const response = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentMethod: 'razorpay',
          paymentId: paymentResponse.razorpay_payment_id,
          orderId: orderId,
          signature: paymentResponse.razorpay_signature
        }),
      });

      if (response.ok) {
        // Payment successful
        alert('Payment successful! Your order has been placed.');
        queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
        queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      } else {
        alert('Payment verification failed. Please try again.');
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      alert('Payment verification failed. Please contact support.');
    }
  };

  const formatPrice = (price: number) => {
    return `₹${price.toFixed(2)}`;
  };

  if (cartItems.length === 0) {
    return (
      <MobileLayout>
        <header className="gradient-bg text-white p-6">
          <div className="flex items-center mb-4">
            <Link href="/wellness-store">
              <Button variant="ghost" size="sm" className="w-10 h-10 rounded-full bg-white bg-opacity-20 mr-3">
                <ArrowLeft className="w-5 h-5 text-white" />
              </Button>
            </Link>
            <h1 className="text-xl font-semibold">Shopping Cart</h1>
          </div>
        </header>

        <main className="px-6 py-12 text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">Your cart is empty</h3>
          <p className="text-gray-500 mb-6">Add some wellness products to get started!</p>
          <Link href="/wellness-store">
            <Button className="gradient-bg">
              Browse Products
            </Button>
          </Link>
        </main>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      {/* Header */}
      <header className="gradient-bg text-white p-6">
        <div className="flex items-center mb-4">
          <Link href="/wellness-store">
            <Button variant="ghost" size="sm" className="w-10 h-10 rounded-full bg-white bg-opacity-20 mr-3">
              <ArrowLeft className="w-5 h-5 text-white" />
            </Button>
          </Link>
          <h1 className="text-xl font-semibold">Shopping Cart</h1>
        </div>
        <p className="text-blue-100 text-sm">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>
      </header>

      {/* Main Content */}
      <main className="px-6 pb-24">
        {/* Cart Items */}
        <div className="space-y-4 mb-6">
          {cartItems.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  {/* Product Image */}
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    {item.product.imageUrl ? (
                      <img 
                        src={item.product.imageUrl} 
                        alt={item.product.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <ShoppingBag className="w-8 h-8 text-gray-400" />
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-800 text-sm line-clamp-2">
                      {item.product.name}
                    </h3>
                    <p className="text-primary font-semibold text-sm">
                      {formatPrice(parseFloat(item.product.price))}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      disabled={updateQuantityMutation.isPending}
                      className="w-8 h-8 p-0"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      disabled={updateQuantityMutation.isPending || item.quantity >= item.product.stockQuantity}
                      className="w-8 h-8 p-0"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Remove Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItemMutation.mutate(item.id)}
                    disabled={removeItemMutation.isPending}
                    className="w-8 h-8 p-0 text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-800 mb-4">Order Summary</h3>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax (18% GST)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-primary">{formatPrice(total)}</span>
              </div>
            </div>

            {shipping > 0 && (
              <div className="bg-blue-50 rounded-lg p-3 mb-4">
                <p className="text-sm text-blue-700">
                  Add ₹{formatPrice(1000 - subtotal)} more for free shipping!
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-800 mb-4">Payment Methods</h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 border rounded-lg bg-blue-50 border-blue-200">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Razer Pay</p>
                  <p className="text-xs text-gray-600">Secure payment gateway</p>
                </div>
                <Badge className="bg-blue-600 text-white text-xs">Recommended</Badge>
              </div>
              
              <div className="flex items-center space-x-3 p-3 border rounded-lg">
                <Shield className="w-5 h-5 text-gray-600" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Other Payment Methods</p>
                  <p className="text-xs text-gray-600">Coming soon</p>
                </div>
                <Badge variant="secondary" className="text-xs">Soon</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Checkout Button */}
        <Button
          onClick={handleCheckout}
          disabled={isCheckingOut || createOrderMutation.isPending}
          className="w-full gradient-bg text-white py-3 text-lg font-medium"
        >
          {isCheckingOut || createOrderMutation.isPending ? 'Processing...' : `Proceed to Pay ${formatPrice(total)}`}
        </Button>

        <p className="text-xs text-gray-500 text-center mt-3">
          By proceeding, you agree to our terms and conditions
        </p>
      </main>
    </MobileLayout>
  );
}







