"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"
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

export default function BusesPage() {
  const [buses, setBuses] = useState([
    {
      id: "BUS-101",
      name: "Express Luxury",
      type: "AC Sleeper",
      capacity: 40,
      available: 35,
      status: "Active",
      features: ["WiFi", "Charging Ports", "Reclining Seats"],
    },
    {
      id: "BUS-205",
      name: "City Cruiser",
      type: "AC Seater",
      capacity: 50,
      available: 42,
      status: "Active",
      features: ["WiFi", "Air Conditioning"],
    },
    {
      id: "BUS-312",
      name: "Night Rider",
      type: "Non-AC Sleeper",
      capacity: 36,
      available: 30,
      status: "Active",
      features: ["Reclining Seats", "Reading Lights"],
    },
    {
      id: "BUS-156",
      name: "Comfort Plus",
      type: "AC Semi-Sleeper",
      capacity: 45,
      available: 0,
      status: "Maintenance",
      features: ["WiFi", "Charging Ports", "Air Conditioning"],
    },
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingBus, setEditingBus] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    capacity: "",
    available: "",
    status: "Active",
    features: "",
  })

  const handleAddBus = () => {
    const newBus = {
      id: `BUS-${Math.floor(Math.random() * 900) + 100}`,
      name: formData.name,
      type: formData.type,
      capacity: Number(formData.capacity),
      available: Number(formData.available),
      status: formData.status,
      features: formData.features.split(",").map((f) => f.trim()),
    }
    setBuses([...buses, newBus])
    setIsAddDialogOpen(false)
    resetForm()
  }

  const handleEditBus = () => {
    setBuses(
      buses.map((bus) =>
        bus.id === editingBus.id
          ? {
              ...bus,
              name: formData.name,
              type: formData.type,
              capacity: Number(formData.capacity),
              available: Number(formData.available),
              status: formData.status,
              features: formData.features.split(",").map((f) => f.trim()),
            }
          : bus,
      ),
    )
    setIsEditDialogOpen(false)
    setEditingBus(null)
    resetForm()
  }

  const handleDeleteBus = (id: string) => {
    if (confirm("Are you sure you want to delete this bus?")) {
      setBuses(buses.filter((bus) => bus.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      type: "",
      capacity: "",
      available: "",
      status: "Active",
      features: "",
    })
  }

  const openEditDialog = (bus: any) => {
    setEditingBus(bus)
    setFormData({
      name: bus.name,
      type: bus.type,
      capacity: String(bus.capacity),
      available: String(bus.available),
      status: bus.status,
      features: bus.features.join(", "),
    })
    setIsEditDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Bus Fleet Management</h1>
          <p className="text-muted-foreground mt-2">Manage your bus fleet and availability</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Bus
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {buses.map((bus) => (
          <Card key={bus.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{bus.name}</CardTitle>
                  <CardDescription>
                    {bus.id} • {bus.type}
                  </CardDescription>
                </div>
                <Badge variant={bus.status === "Active" ? "default" : "secondary"}>{bus.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Capacity</p>
                  <p className="text-2xl font-bold">{bus.capacity}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Available Seats</p>
                  <p className="text-2xl font-bold">{bus.available}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Features</p>
                <div className="flex flex-wrap gap-2">
                  {bus.features.map((feature) => (
                    <Badge key={feature} variant="outline">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent"
                  onClick={() => openEditDialog(bus)}
                >
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent"
                  onClick={() => alert(`View schedule for ${bus.id}`)}
                >
                  View Schedule
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleDeleteBus(bus.id)}>
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Bus</DialogTitle>
            <DialogDescription>Fill in the details to add a new bus to your fleet.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Bus Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Express Luxury"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Bus Type</Label>
              <Input
                id="type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                placeholder="AC Sleeper"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity</Label>
                <Input
                  id="capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  placeholder="40"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="available">Available Seats</Label>
                <Input
                  id="available"
                  type="number"
                  value={formData.available}
                  onChange={(e) => setFormData({ ...formData, available: e.target.value })}
                  placeholder="35"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Input
                id="status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                placeholder="Active"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="features">Features (comma separated)</Label>
              <Input
                id="features"
                value={formData.features}
                onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                placeholder="WiFi, Charging Ports, Reclining Seats"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddBus}>Add Bus</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Bus</DialogTitle>
            <DialogDescription>Update the bus details below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Bus Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-type">Bus Type</Label>
              <Input
                id="edit-type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-capacity">Capacity</Label>
                <Input
                  id="edit-capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-available">Available Seats</Label>
                <Input
                  id="edit-available"
                  type="number"
                  value={formData.available}
                  onChange={(e) => setFormData({ ...formData, available: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-status">Status</Label>
              <Input
                id="edit-status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-features">Features (comma separated)</Label>
              <Input
                id="edit-features"
                value={formData.features}
                onChange={(e) => setFormData({ ...formData, features: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditBus}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
