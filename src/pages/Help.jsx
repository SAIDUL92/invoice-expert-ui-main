import { Book, MessageCircle, FileQuestion, Mail } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const helpResources = [
  {
    icon: Book,
    title: "Documentation",
    description: "Learn how to use all features of WP InvoiceXpert",
    action: "Read Docs",
  },
  {
    icon: FileQuestion,
    title: "FAQs",
    description: "Find answers to commonly asked questions",
    action: "View FAQs",
  },
  {
    icon: MessageCircle,
    title: "Community Forum",
    description: "Connect with other users and share experiences",
    action: "Visit Forum",
  },
  {
    icon: Mail,
    title: "Contact Support",
    description: "Get help from our support team",
    action: "Contact Us",
  },
];

const Help = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Help & Support</h1>
        <p className="text-muted-foreground">Get help and learn how to use WP InvoiceXpert</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {helpResources.map((resource) => (
          <Card key={resource.title} className="transition-all hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="rounded-full p-3 bg-primary/10">
                  <resource.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="mb-2">{resource.title}</CardTitle>
                  <CardDescription>{resource.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                {resource.action}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Start Guide</CardTitle>
          <CardDescription>Get started with WP InvoiceXpert in a few simple steps</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
              1
            </div>
            <div>
              <h3 className="font-semibold mb-1">Set up your company profile</h3>
              <p className="text-sm text-muted-foreground">
                Go to Settings and add your company information, logo, and preferences
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
              2
            </div>
            <div>
              <h3 className="font-semibold mb-1">Add your first client</h3>
              <p className="text-sm text-muted-foreground">
                Navigate to Clients and create your first client profile
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
              3
            </div>
            <div>
              <h3 className="font-semibold mb-1">Create your first invoice</h3>
              <p className="text-sm text-muted-foreground">
                Go to Invoices, click "New Invoice" and fill in the details
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
              4
            </div>
            <div>
              <h3 className="font-semibold mb-1">Send and track payments</h3>
              <p className="text-sm text-muted-foreground">
                Download PDF or send via email, then track payment status
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Help;
