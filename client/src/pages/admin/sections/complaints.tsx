import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Eye, CheckCircle, XCircle, Trash2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TableSkeleton } from "@/components/ui/content-skeleton";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Complaint, ComplaintStatus } from "@shared/schema";

const ITEMS_PER_PAGE = 10;

const statusConfig: Record<ComplaintStatus, { label: string; variant: "default" | "secondary" | "destructive"; icon: React.ReactNode }> = {
  uncompleted: { label: "Uncompleted", variant: "secondary", icon: <Clock className="h-3 w-3" /> },
  completed: { label: "Completed", variant: "default", icon: <CheckCircle className="h-3 w-3" /> },
  trash: { label: "Trash", variant: "destructive", icon: <Trash2 className="h-3 w-3" /> },
};

export default function AdminComplaints() {
  const { toast } = useToast();
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ComplaintStatus | "all">("all");
  const [page, setPage] = useState(1);

  const { data: complaints, isLoading } = useQuery<Complaint[]>({
    queryKey: ["/api/complaints"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ComplaintStatus }) =>
      apiRequest("PATCH", `/api/complaints/${id}/status`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/complaints"] });
      toast({ title: "Success", description: "Complaint status updated" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update status", variant: "destructive" });
    },
  });

  const filteredComplaints = (complaints || []).filter((c) => {
    if (activeTab === "all") return true;
    return c.status === activeTab;
  });

  const totalPages = Math.ceil(filteredComplaints.length / ITEMS_PER_PAGE);
  const paginatedComplaints = filteredComplaints.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handleViewDetails = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setDetailDialogOpen(true);
  };

  const handleStatusChange = (id: string, status: ComplaintStatus) => {
    updateStatusMutation.mutate({ id, status });
  };

  const getStatusBadge = (status: ComplaintStatus) => {
    const config = statusConfig[status];
    return (
      <Badge variant={config.variant} className="gap-1">
        {config.icon}
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Complaints Management</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={(v) => { setActiveTab(v as ComplaintStatus | "all"); setPage(1); }}>
            <TabsList className="mb-6">
              <TabsTrigger value="all" data-testid="tab-all">
                All ({complaints?.length || 0})
              </TabsTrigger>
              <TabsTrigger value="uncompleted" data-testid="tab-uncompleted">
                Uncompleted ({complaints?.filter(c => c.status === "uncompleted").length || 0})
              </TabsTrigger>
              <TabsTrigger value="completed" data-testid="tab-completed">
                Completed ({complaints?.filter(c => c.status === "completed").length || 0})
              </TabsTrigger>
              <TabsTrigger value="trash" data-testid="tab-trash">
                Trash ({complaints?.filter(c => c.status === "trash").length || 0})
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-0">
              {isLoading ? (
                <TableSkeleton rows={5} />
              ) : paginatedComplaints.length > 0 ? (
                <>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paginatedComplaints.map((complaint) => (
                          <TableRow key={complaint.id} data-testid={`row-complaint-${complaint.id}`}>
                            <TableCell className="font-mono text-xs">
                              {complaint.id.slice(0, 8)}...
                            </TableCell>
                            <TableCell className="font-medium">{complaint.name}</TableCell>
                            <TableCell>{complaint.phone}</TableCell>
                            <TableCell>{getStatusBadge(complaint.status as ComplaintStatus)}</TableCell>
                            <TableCell className="text-muted-foreground text-sm">
                              {complaint.createdAt ? new Date(complaint.createdAt).toLocaleDateString() : "-"}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleViewDetails(complaint)}
                                  data-testid={`button-view-${complaint.id}`}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Select
                                  value={complaint.status}
                                  onValueChange={(value) => handleStatusChange(complaint.id, value as ComplaintStatus)}
                                >
                                  <SelectTrigger className="w-[140px]" data-testid={`select-status-${complaint.id}`}>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="uncompleted">Uncompleted</SelectItem>
                                    <SelectItem value="completed">Completed</SelectItem>
                                    <SelectItem value="trash">Trash</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {totalPages > 1 && (
                    <div className="mt-6 flex justify-center">
                      <Pagination>
                        <PaginationContent>
                          <PaginationItem>
                            <PaginationPrevious
                              onClick={() => setPage((p) => Math.max(1, p - 1))}
                              className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                              data-testid="button-prev-page"
                            />
                          </PaginationItem>
                          {Array.from({ length: Math.min(7, totalPages) }).map((_, i) => {
                            const pageNum = i + 1;
                            return (
                              <PaginationItem key={pageNum}>
                                <PaginationLink
                                  onClick={() => setPage(pageNum)}
                                  isActive={page === pageNum}
                                  className="cursor-pointer"
                                  data-testid={`button-page-${pageNum}`}
                                >
                                  {pageNum}
                                </PaginationLink>
                              </PaginationItem>
                            );
                          })}
                          <PaginationItem>
                            <PaginationNext
                              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                              className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                              data-testid="button-next-page"
                            />
                          </PaginationItem>
                        </PaginationContent>
                      </Pagination>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  No complaints found in this category.
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Complaint Details</DialogTitle>
            <DialogDescription>
              Submitted on {selectedComplaint?.createdAt ? new Date(selectedComplaint.createdAt).toLocaleString() : "-"}
            </DialogDescription>
          </DialogHeader>
          {selectedComplaint && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Name</label>
                  <p className="text-foreground">{selectedComplaint.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Phone</label>
                  <p className="text-foreground">{selectedComplaint.phone}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Status</label>
                <div className="mt-1">{getStatusBadge(selectedComplaint.status as ComplaintStatus)}</div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Complaint</label>
                <p className="text-foreground mt-1 whitespace-pre-wrap">{selectedComplaint.complaint}</p>
              </div>
              {selectedComplaint.image && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Attached Image</label>
                  <img
                    src={selectedComplaint.image}
                    alt="Complaint attachment"
                    className="mt-2 max-h-64 rounded-lg border border-border object-contain"
                  />
                </div>
              )}
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => handleStatusChange(selectedComplaint.id, "uncompleted")}
                  disabled={selectedComplaint.status === "uncompleted"}
                  data-testid="button-mark-uncompleted"
                >
                  <Clock className="h-4 w-4 mr-2" />
                  Mark Uncompleted
                </Button>
                <Button
                  variant="default"
                  onClick={() => handleStatusChange(selectedComplaint.id, "completed")}
                  disabled={selectedComplaint.status === "completed"}
                  data-testid="button-mark-completed"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark Completed
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleStatusChange(selectedComplaint.id, "trash")}
                  disabled={selectedComplaint.status === "trash"}
                  data-testid="button-move-trash"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Move to Trash
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
