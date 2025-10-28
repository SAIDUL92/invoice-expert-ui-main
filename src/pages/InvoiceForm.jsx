import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Upload, Plus, Trash2, Download, Save, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const InvoiceForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [invoiceData, setInvoiceData] = useState({
    from: "Userflow Inc.",
    fromAddress: "123 Userflow Ave, Suite 100, San Francisco, CA 94107, USA",
    billTo: "Test Enterprise",
    billToEmail: "test@gmail.com",
    billToAddress: "1901 Thornridge Cir. Shiloh, Hawaii, USA, 81063",
    invoiceNumber: "UXERFLOW-INV001",
    issueDate: "2025-10-27",
    dueDate: "2025-11-11",
    paymentTerms: "Net 15",
    currency: "US Dollar",
    items: [
      { name: "Web Design", qty: 2, rate: 500, total: 1000 },
      { name: "Rebranding", qty: 1, rate: 500, total: 500 },
      { name: "Marketing SEO", qty: 1, rate: 500, total: 500 },
    ],
    discount: 0,
    tax: 0,
  });

  const calculateSubtotal = () => {
    return invoiceData.items.reduce((sum, item) => sum + item.total, 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const discountAmount = (subtotal * invoiceData.discount) / 100;
    const taxAmount = ((subtotal - discountAmount) * invoiceData.tax) / 100;
    return subtotal - discountAmount + taxAmount;
  };

  const handleAddItem = () => {
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, { name: "", qty: 1, rate: 0, total: 0 }],
    });
  };

  const handleRemoveItem = (index) => {
    const newItems = invoiceData.items.filter((_, i) => i !== index);
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...invoiceData.items];
    newItems[index][field] = value;
    if (field === "qty" || field === "rate") {
      newItems[index].total = newItems[index].qty * newItems[index].rate;
    }
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const handleSaveInvoice = () => {
    toast.success(`Invoice ${isEdit ? "updated" : "created"} successfully!`);
    navigate("/invoices");
  };

  const handleSaveDraft = () => {
    toast.success("Invoice saved as draft!");
    navigate("/invoices");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/invoices")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {isEdit ? "Edit Invoice" : "New Invoice"}
            </h1>
            <p className="text-muted-foreground">
              {isEdit ? "Update invoice details" : "Fill in the details of your invoice"}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="h-4 w-4 mr-2" />
            Save as Draft
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download as PDF
          </Button>
          <Button onClick={handleSaveInvoice}>
            <Send className="h-4 w-4 mr-2" />
            Send Invoice
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left side - Invoice Form */}
        <Card className="p-6 space-y-6">
          <div>
            <h2 className="text-xl font-bold mb-2">Invoice details</h2>
            <p className="text-sm text-muted-foreground">Fill in the details of your invoice.</p>
          </div>

          {/* From Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>From</Label>
              <Button variant="ghost" size="sm" className="h-8 gap-2">
                <Upload className="h-4 w-4" />
                Logo
              </Button>
            </div>
            <Input
              value={invoiceData.from}
              onChange={(e) => setInvoiceData({ ...invoiceData, from: e.target.value })}
              placeholder="Your company name"
            />
            <Textarea
              value={invoiceData.fromAddress}
              onChange={(e) => setInvoiceData({ ...invoiceData, fromAddress: e.target.value })}
              placeholder="Your company address"
              rows={2}
            />
          </div>

          {/* Bill To Section */}
          <div className="space-y-4">
            <Label>Bill to</Label>
            <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-md">
              <div className="h-8 w-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-semibold">
                T
              </div>
              <div className="flex-1">
                <p className="font-medium">{invoiceData.billTo}</p>
                <p className="text-sm text-muted-foreground">{invoiceData.billToEmail}</p>
              </div>
            </div>
          </div>

          {/* Invoice Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Invoice number</Label>
              <Input
                value={invoiceData.invoiceNumber}
                onChange={(e) => setInvoiceData({ ...invoiceData, invoiceNumber: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Issue Date</Label>
              <Input
                type="date"
                value={invoiceData.issueDate}
                onChange={(e) => setInvoiceData({ ...invoiceData, issueDate: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Due date</Label>
              <Input
                type="date"
                value={invoiceData.dueDate}
                onChange={(e) => setInvoiceData({ ...invoiceData, dueDate: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Payment Terms</Label>
              <Select
                value={invoiceData.paymentTerms}
                onValueChange={(value) => setInvoiceData({ ...invoiceData, paymentTerms: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Net 15">Net 15</SelectItem>
                  <SelectItem value="Net 30">Net 30</SelectItem>
                  <SelectItem value="Net 45">Net 45</SelectItem>
                  <SelectItem value="Net 60">Net 60</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Address</Label>
            <Textarea
              value={invoiceData.billToAddress}
              onChange={(e) => setInvoiceData({ ...invoiceData, billToAddress: e.target.value })}
              rows={2}
            />
          </div>

          {/* Invoice Items */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Invoice items</h3>
            </div>

            <div className="space-y-2">
              <Label>Currency</Label>
              <Select
                value={invoiceData.currency}
                onValueChange={(value) => setInvoiceData({ ...invoiceData, currency: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="US Dollar">US Dollar</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                  <SelectItem value="BDT">BDT</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-12 gap-2 text-sm font-medium text-muted-foreground">
                <div className="col-span-5">Items</div>
                <div className="col-span-2">QTY</div>
                <div className="col-span-2">Rate</div>
                <div className="col-span-2">Total</div>
                <div className="col-span-1"></div>
              </div>

              {invoiceData.items.map((item, index) => (
                <div key={index} className="grid grid-cols-12 gap-2 items-center">
                  <Input
                    className="col-span-5"
                    value={item.name}
                    onChange={(e) => handleItemChange(index, "name", e.target.value)}
                    placeholder="Item name"
                  />
                  <Input
                    className="col-span-2"
                    type="number"
                    value={item.qty}
                    onChange={(e) => handleItemChange(index, "qty", Number(e.target.value))}
                  />
                  <Input
                    className="col-span-2"
                    type="number"
                    value={item.rate}
                    onChange={(e) => handleItemChange(index, "rate", Number(e.target.value))}
                  />
                  <Input
                    className="col-span-2"
                    value={`$${item.total.toFixed(2)}`}
                    readOnly
                    disabled
                  />
                  <Button
                    className="col-span-1"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveItem(index)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}

              <Button variant="outline" onClick={handleAddItem} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="space-y-2">
                <Label>Discount (%)</Label>
                <Input
                  type="number"
                  value={invoiceData.discount}
                  onChange={(e) => setInvoiceData({ ...invoiceData, discount: Number(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label>Tax (%)</Label>
                <Input
                  type="number"
                  value={invoiceData.tax}
                  onChange={(e) => setInvoiceData({ ...invoiceData, tax: Number(e.target.value) })}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Right side - Invoice Preview */}
        <Card className="p-6 space-y-6 bg-muted/30">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Invoice</h2>
              <p className="text-sm text-muted-foreground">
                Invoice Number: {invoiceData.invoiceNumber}
              </p>
              <p className="text-sm text-muted-foreground">
                Issue Date: {new Date(invoiceData.issueDate).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
            <Button variant="ghost" size="icon" className="h-12 w-12 bg-primary">
              <Upload className="h-6 w-6 text-primary-foreground" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-medium mb-2">From</p>
              <p className="font-semibold">{invoiceData.from}</p>
              <p className="text-sm text-muted-foreground">{invoiceData.fromAddress}</p>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Billed to</p>
              <p className="font-semibold">{invoiceData.billTo}</p>
              <p className="text-sm text-muted-foreground">{invoiceData.billToEmail}</p>
              <p className="text-sm text-muted-foreground">{invoiceData.billToAddress}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-medium">Payment Terms</p>
              <p className="font-semibold">{invoiceData.paymentTerms}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Due date</p>
              <p className="font-semibold">
                {new Date(invoiceData.dueDate).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-12 gap-2 text-sm font-medium pb-2 border-b">
              <div className="col-span-5">Item</div>
              <div className="col-span-2 text-center">Qty</div>
              <div className="col-span-2 text-right">Rate</div>
              <div className="col-span-3 text-right">Amount</div>
            </div>

            {invoiceData.items.map((item, index) => (
              <div key={index} className="grid grid-cols-12 gap-2 text-sm">
                <div className="col-span-5 font-medium">{item.name}</div>
                <div className="col-span-2 text-center">{item.qty}</div>
                <div className="col-span-2 text-right">${item.rate.toFixed(2)}</div>
                <div className="col-span-3 text-right">${item.total.toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-4 border-t">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-medium">${calculateSubtotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Discount ({invoiceData.discount}%)</span>
              <span className="font-medium text-destructive">
                -${((calculateSubtotal() * invoiceData.discount) / 100).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Tax ({invoiceData.tax}%)</span>
              <span className="font-medium">
                ${(((calculateSubtotal() - (calculateSubtotal() * invoiceData.discount) / 100) * invoiceData.tax) / 100).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t">
              <span>Total</span>
              <span className="text-primary">${calculateTotal().toFixed(2)}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default InvoiceForm;
