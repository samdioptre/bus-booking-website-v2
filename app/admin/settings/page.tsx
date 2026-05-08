"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">Configure your bus booking system</p>
      </div>

      {/* General Settings */}
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
          <CardDescription>Basic configuration for your booking system</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="company">Company Name</Label>
            <Input id="company" placeholder="Your Bus Company" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Contact Email</Label>
            <Input id="email" type="email" placeholder="contact@busbooking.com" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone">Contact Phone</Label>
            <Input id="phone" placeholder="+1-234-567-8900" />
          </div>
          <Button onClick={() => alert("General settings saved successfully!")}>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Booking Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Booking Settings</CardTitle>
          <CardDescription>Configure booking and payment options</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Allow Same-Day Bookings</Label>
              <p className="text-sm text-muted-foreground">Customers can book tickets for today</p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto-Confirm Bookings</Label>
              <p className="text-sm text-muted-foreground">Automatically confirm bookings after payment</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Enable Cancellations</Label>
              <p className="text-sm text-muted-foreground">Allow customers to cancel bookings</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="cancellation">Cancellation Period (hours)</Label>
            <Input id="cancellation" type="number" placeholder="24" />
          </div>
          <Button onClick={() => alert("Booking settings saved successfully!")}>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
          <CardDescription>Manage email and SMS notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Email Notifications</Label>
              <p className="text-sm text-muted-foreground">Send booking confirmations via email</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>SMS Notifications</Label>
              <p className="text-sm text-muted-foreground">Send booking confirmations via SMS</p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Admin Alerts</Label>
              <p className="text-sm text-muted-foreground">Receive notifications for new bookings</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Button onClick={() => alert("Notification settings saved successfully!")}>Save Changes</Button>
        </CardContent>
      </Card>
    </div>
  )
}
