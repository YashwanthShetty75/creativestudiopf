import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Plus, X, Award, ArrowLeft, Upload, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Certificate {
  id: string;
  title: string;
  description: string | null;
  image_path: string;
  issued_by: string | null;
  issued_date: string | null;
  created_at: string | null;
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;

const staticCertificates: Certificate[] = [
  {
    id: "static-1",
    title: "Certificate of Achievement",
    description: "Yashwanth S — Class 10, Vidyaniketan Public School",
    image_path: "",
    issued_by: "Vidyaniketan Public School",
    issued_date: null,
    created_at: null,
    _staticUrl: "/certificates/cert-yashwanth.jpg",
  },
  {
    id: "static-2",
    title: "Selling Online",
    description: "Online selling certification",
    image_path: "",
    issued_by: null,
    issued_date: null,
    created_at: null,
    _staticUrl: "/certificates/cert-selling-online.jpg",
  },
] as any;

const Certificates = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [viewingImage, setViewingImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [issuedBy, setIssuedBy] = useState("");
  const [issuedDate, setIssuedDate] = useState("");
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    fetchCertificates();
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase.rpc("has_role", {
        _user_id: user.id,
        _role: "admin",
      });
      setIsAdmin(!!data);
    }
  };

  const fetchCertificates = async () => {
    const { data, error } = await supabase
      .from("certificates")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setCertificates(data);
    setLoading(false);
  };

  const getImageUrl = (cert: any) =>
    cert._staticUrl || `${SUPABASE_URL}/storage/v1/object/public/certificates/${cert.image_path}`;

  const allCertificates = [...certificates, ...staticCertificates];

  const handleUpload = async () => {
    if (!file || !title) {
      toast({ title: "Please provide a title and image", variant: "destructive" });
      return;
    }

    setUploading(true);
    const ext = file.name.split(".").pop();
    const filePath = `${Date.now()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("certificates")
      .upload(filePath, file);

    if (uploadError) {
      toast({ title: "Upload failed", description: uploadError.message, variant: "destructive" });
      setUploading(false);
      return;
    }

    const { error: insertError } = await supabase.from("certificates").insert({
      title,
      description: description || null,
      image_path: filePath,
      issued_by: issuedBy || null,
      issued_date: issuedDate || null,
    });

    if (insertError) {
      toast({ title: "Save failed", description: insertError.message, variant: "destructive" });
    } else {
      toast({ title: "Certificate added!" });
      setTitle("");
      setDescription("");
      setIssuedBy("");
      setIssuedDate("");
      setFile(null);
      setDialogOpen(false);
      fetchCertificates();
    }
    setUploading(false);
  };

  const handleDelete = async (cert: Certificate) => {
    await supabase.storage.from("certificates").remove([cert.image_path]);
    await supabase.from("certificates").delete().eq("id", cert.id);
    toast({ title: "Certificate deleted" });
    fetchCertificates();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="px-[5%] md:px-[10%] py-8 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <Award className="h-7 w-7 text-primary" />
            <h1 className="font-display text-3xl md:text-4xl tracking-wide">
              CERTIFICATES
            </h1>
          </div>
        </div>

        {isAdmin && (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" /> Add Certificate
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="font-display text-2xl tracking-wide">
                  Add Certificate
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div>
                  <Label>Title *</Label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Certificate title"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Input
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Brief description"
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Issued By</Label>
                    <Input
                      value={issuedBy}
                      onChange={(e) => setIssuedBy(e.target.value)}
                      placeholder="Organization"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Date</Label>
                    <Input
                      type="date"
                      value={issuedDate}
                      onChange={(e) => setIssuedDate(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label>Certificate Image *</Label>
                  <div className="mt-1 border border-dashed border-border rounded-md p-4 text-center">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                      className="hidden"
                      id="cert-file"
                    />
                    <label htmlFor="cert-file" className="cursor-pointer flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                      <Upload className="h-6 w-6" />
                      <span className="text-sm">{file ? file.name : "Click to upload"}</span>
                    </label>
                  </div>
                </div>
                <Button onClick={handleUpload} disabled={uploading} className="w-full">
                  {uploading ? "Uploading..." : "Add Certificate"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Grid */}
      <div className="px-[5%] md:px-[10%] py-12">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-[4/3] bg-card animate-pulse rounded-md" />
            ))}
          </div>
        ) : allCertificates.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Award className="h-16 w-16 mx-auto mb-4 opacity-30" />
            <p className="text-lg">No certificates yet</p>
            {isAdmin && <p className="text-sm mt-2">Click "Add Certificate" to get started</p>}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCertificates.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-card rounded-md overflow-hidden border border-border hover:border-primary/40 transition-colors cursor-pointer"
                onClick={() => setViewingImage(getImageUrl(cert))}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={getImageUrl(cert)}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg tracking-wide">{cert.title}</h3>
                  {cert.issued_by && (
                    <p className="text-sm text-muted-foreground mt-1">By {cert.issued_by}</p>
                  )}
                  {cert.description && (
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{cert.description}</p>
                  )}
                </div>
                {isAdmin && !cert.id.startsWith("static") && (
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(cert); }}
                    className="absolute top-2 right-2 p-2 bg-destructive/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="h-4 w-4 text-destructive-foreground" />
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {viewingImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setViewingImage(null)}
          >
            <button
              onClick={() => setViewingImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-card border border-border hover:border-primary transition-colors z-10"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={viewingImage}
              alt="Certificate"
              className="max-w-full max-h-[85vh] object-contain rounded-md"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Certificates;
