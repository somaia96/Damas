import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ContentSkeleton } from "@/components/ui/content-skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Decision } from "@shared/schema";

const decisionSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  category: z.string().optional(),
});

type DecisionFormData = z.infer<typeof decisionSchema>;

export default function AdminDecisions() {
  const { toast } = useToast();
  const [editingItem, setEditingItem] = useState<Decision | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<Decision | null>(null);

  const { data: decisionItems, isLoading } = useQuery<Decision[]>({
    queryKey: ["/api/decisions"],
  });

  const form = useForm<DecisionFormData>({
    resolver: zodResolver(decisionSchema),
    defaultValues: {
      title: "",
      content: "",
      category: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: DecisionFormData) => apiRequest("POST", "/api/decisions", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/decisions"] });
      form.reset();
      toast({ title: "Success", description: "Decision created successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create decision", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: DecisionFormData & { id: string }) => 
      apiRequest("PUT", `/api/decisions/${data.id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/decisions"] });
      setEditingItem(null);
      form.reset();
      toast({ title: "Success", description: "Decision updated successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update decision", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/decisions/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/decisions"] });
      setDeleteDialogOpen(false);
      setItemToDelete(null);
      toast({ title: "Success", description: "Decision deleted successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete decision", variant: "destructive" });
    },
  });

  const onSubmit = (data: DecisionFormData) => {
    if (editingItem) {
      updateMutation.mutate({ ...data, id: editingItem.id });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (item: Decision) => {
    setEditingItem(item);
    form.reset({
      title: item.title,
      content: item.content,
      category: item.category || "",
    });
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
    form.reset();
  };

  const handleDelete = (item: Decision) => {
    setItemToDelete(item);
    setDeleteDialogOpen(true);
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>{editingItem ? "Edit Decision" : "Add Decision"}</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Decision title" {...field} data-testid="input-decision-title" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Budget, Policy" {...field} data-testid="input-decision-category" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Decision details..." 
                        className="min-h-[120px]"
                        {...field} 
                        data-testid="input-decision-content"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end gap-2">
                {editingItem && (
                  <Button type="button" variant="outline" onClick={handleCancelEdit} data-testid="button-cancel-edit">
                    Cancel
                  </Button>
                )}
                <Button 
                  type="submit" 
                  disabled={createMutation.isPending || updateMutation.isPending}
                  data-testid="button-submit-decision"
                >
                  {editingItem ? (
                    updateMutation.isPending ? "Updating..." : "Update"
                  ) : (
                    createMutation.isPending ? "Adding..." : "Add Decision"
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-xl font-semibold mb-4">Decisions</h2>
        {isLoading ? (
          <ContentSkeleton count={6} showImage={false} />
        ) : decisionItems && decisionItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {decisionItems.map((item) => (
              <Card key={item.id} data-testid={`card-admin-decision-${item.id}`}>
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold line-clamp-1">{item.title}</h3>
                    {item.category && (
                      <Badge variant="secondary" className="shrink-0 text-xs">
                        {item.category}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-3">{item.content}</p>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleEdit(item)}
                      data-testid={`button-edit-decision-${item.id}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="destructive" 
                      size="sm" 
                      onClick={() => handleDelete(item)}
                      data-testid={`button-delete-decision-${item.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            No decisions yet. Add your first one above.
          </div>
        )}
      </div>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Decision</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{itemToDelete?.title}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)} data-testid="button-cancel-delete">
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => itemToDelete && deleteMutation.mutate(itemToDelete.id)}
              disabled={deleteMutation.isPending}
              data-testid="button-confirm-delete"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
