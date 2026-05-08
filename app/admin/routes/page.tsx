"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, MapPin } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function RoutesPage() {
  const [routes, setRoutes] = useState([
    {
      id: "RT-001",
      from: "New York",
      to: "Boston",
      distance: "215 miles",
      duration: "4h 30m",
      price: 75,
      stops: 2,
      frequency: "Daily",
      activeBuses: 5,
    },
    {
      id: "RT-002",
      from: "Los Angeles",
      to: "San Francisco",
      distance: "382 miles",
      duration: "6h 15m",
      price: 85,
      stops: 3,
      frequency: "Daily",
      activeBuses: 8,
    },
    {
      id: "RT-003",
      from: "Chicago",
      to: "Detroit",
      distance: "283 miles",
      duration: "5h 00m",
      price: 60,
      stops: 1,
      frequency: "Mon-Fri",
      activeBuses: 4,
    },
    {
      id: "RT-004",
      from: "Miami",
      to: "Orlando",
      distance: "235 miles",
      duration: "4h 00m",
      price: 65,
      stops: 2,
      frequency: "Daily",
      activeBuses: 6,
    },
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingRoute, setEditingRoute] = useState<any>(null)
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    distance: "",
    duration: "",
    price: "",
    stops: "",
    frequency: "Daily",
    activeBuses: "",
  })

  const handleAddRoute = () => {
    const newRoute = {
      id: `RT-${String(routes.length + 1).padStart(3, "0")}`,
      from: formData.from,
      to: formData.to,
      distance: formData.distance,
      duration: formData.duration,
      price: Number(formData.price),
      stops: Number(formData.stops),
      frequency: formData.frequency,
      activeBuses: Number(formData.activeBuses),
    }
    setRoutes([...routes, newRoute])
    setIsAddDialogOpen(false)
    resetForm()
  }

  const handleEditRoute = () => {
    setRoutes(
      routes.map((route) =>
        route.id === editingRoute.id
          ? {
              ...route,
              from: formData.from,
              to: formData.to,
              distance: formData.distance,
              duration: formData.duration,
              price: Number(formData.price),
              stops: Number(formData.stops),
              frequency: formData.frequency,
              activeBuses: Number(formData.activeBuses),
            }
          : route,
      ),
    )
    setIsEditDialogOpen(false)
    setEditingRoute(null)
    resetForm()
  }

  const handleDeleteRoute = (id: string) => {
    if (confirm("Are you sure you want to delete this route?")) {
      setRoutes(routes.filter((route) => route.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      from: "",
      to: "",
      distance: "",
      duration: "",
      price: "",
      stops: "",
      frequency: "Daily",
      activeBuses: "",
    })
  }

  const openEditDialog = (route: any) => {
    setEditingRoute(route)
    setFormData({
      from: route.from,
      to: route.to,
      distance: route.distance,
      duration: route.duration,
      price: String(route.price),
      stops: String(route.stops),
      frequency: route.frequency,
      activeBuses: String(route.activeBuses),
    })
    setIsEditDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Routes Management</h1>
          <p className="text-muted-foreground mt-2">Configure and manage bus routes</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Route
        </Button>
      </div>

      <div className="grid gap-6">
        {routes.map((route) => (
          <Card key={route.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <CardTitle className="text-xl">
                        {route.from} → {route.to}
                      </CardTitle>
                      <CardDescription>{route.id}</CardDescription>
                    </div>
                  </div>
                </div>
                <Badge>{route.frequency}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-4">
                <div>
                  <p className="text-sm text-muted-foreground">Distance</p>
                  <p className="text-lg font-semibold">{route.distance}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="text-lg font-semibold">{route.duration}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Base Price</p>
                  <p className="text-lg font-semibold">${route.price}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Stops</p>
                  <p className="text-lg font-semibold">{route.stops} stops</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{route.activeBuses} Active Buses</Badge>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => openEditDialog(route)}>
                    Edit Route
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => alert(`View schedule for ${route.id}`)}>
                    View Schedule
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDeleteRoute(route.id)}>
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Route</DialogTitle>
            <DialogDescription>Fill in the details to create a new bus route.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="from">From</Label>
                <Input
                  id="from"
                  value={formData.from}
                  onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                  placeholder="New York"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="to">To</Label>
                <Input
                  id="to"
                  value={formData.to}
                  onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                  placeholder="Boston"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="distance">Distance</Label>
                <Input
                  id="distance"
                  value={formData.distance}
                  onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                  placeholder="215 miles"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input
                  id="duration"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="4h 30m"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="75"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stops">Stops</Label>
                <Input
                  id="stops"
                  type="number"
                  value={formData.stops}
                  onChange={(e) => setFormData({ ...formData, stops: e.target.value })}
                  placeholder="2"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="frequency">Frequency</Label>
                <Input
                  id="frequency"
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                  placeholder="Daily"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="activeBuses">Active Buses</Label>
                <Input
                  id="activeBuses"
                  type="number"
                  value={formData.activeBuses}
                  onChange={(e) => setFormData({ ...formData, activeBuses: e.target.value })}
                  placeholder="5"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddRoute}>Add Route</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Route</DialogTitle>
            <DialogDescription>Update the route details below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-from">From</Label>
                <Input
                  id="edit-from"
                  value={formData.from}
                  onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-to">To</Label>
                <Input
                  id="edit-to"
                  value={formData.to}
                  onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-distance">Distance</Label>
                <Input
                  id="edit-distance"
                  value={formData.distance}
                  onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-duration">Duration</Label>
                <Input
                  id="edit-duration"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-price">Price ($)</Label>
                <Input
                  id="edit-price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-stops">Stops</Label>
                <Input
                  id="edit-stops"
                  type="number"
                  value={formData.stops}
                  onChange={(e) => setFormData({ ...formData, stops: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-frequency">Frequency</Label>
                <Input
                  id="edit-frequency"
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-activeBuses">Active Buses</Label>
                <Input
                  id="edit-activeBuses"
                  type="number"
                  value={formData.activeBuses}
                  onChange={(e) => setFormData({ ...formData, activeBuses: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditRoute}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
