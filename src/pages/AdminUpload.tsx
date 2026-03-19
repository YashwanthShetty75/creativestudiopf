import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Upload, X, Play, Trash2, LogOut } from "lucide-react";

const ACCEPTED_FORMATS = ".mp4,.webm,.mov,.mkv";
const ACCEPTED_MIME = ["video/mp4", "video/webm", "video/quicktime", "video/x-matroska"];
const MAX_SIZE = 2 * 1024 * 1024 * 1024; // 2GB

interface PortfolioVideo {
  id: string;
  title: string;
  description: string | null;
  category: string;
  tag: string;
  storage_path: string;
  thumbnail_path: string | null;
  file_size: number | null;
  mime_type: string | null;
  created_at: string;
}

const AdminUpload = () => {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [videos, setVideos] = useState<PortfolioVideo[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("video");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    checkAdmin();
    fetchVideos();
  }, []);

  const checkAdmin = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate("/login");
      return;
    }
    const { data } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .maybeSingle();

    if (!data) {
      toast.error("Access denied. Admin only.");
      navigate("/");
      return;
    }
    setIsAdmin(true);
  };

  const fetchVideos = async () => {
    const { data } = await supabase
      .from("portfolio_videos")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setVideos(data as PortfolioVideo[]);
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSetFile(file);
  }, []);

  const validateAndSetFile = (file: File) => {
    if (!ACCEPTED_MIME.includes(file.type) && !file.name.match(/\.(mp4|webm|mov|mkv)$/i)) {
      toast.error("Unsupported format. Use MP4, WebM, MOV, or MKV.");
      return;
    }
    if (file.size > MAX_SIZE) {
      toast.error("File too large. Maximum 2GB.");
      return;
    }
    setUploadFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    if (!title) setTitle(file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "));
  };

  const handleUpload = async () => {
    if (!uploadFile || !title.trim()) {
      toast.error("Please provide a title and select a file.");
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    const ext = uploadFile.name.split(".").pop();
    const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;

    // Simulate progress for UX (Supabase JS doesn't expose upload progress natively for standard upload)
    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => Math.min(prev + 2, 90));
    }, 200);

    const { error: uploadError } = await supabase.storage
      .from("portfolio-videos")
      .upload(path, uploadFile, {
        cacheControl: "3600",
        upsert: false,
      });

    clearInterval(progressInterval);

    if (uploadError) {
      setUploading(false);
      setUploadProgress(0);
      toast.error(`Upload failed: ${uploadError.message}`);
      return;
    }

    setUploadProgress(95);

    const { data: { user } } = await supabase.auth.getUser();

    const { error: dbError } = await supabase.from("portfolio_videos").insert({
      title: title.trim(),
      category,
      tag: category === "video" ? "Video" : category === "ppt" ? "PowerPoint" : "Graphic Design",
      storage_path: path,
      file_size: uploadFile.size,
      mime_type: uploadFile.type,
      uploaded_by: user?.id,
    });

    if (dbError) {
      toast.error(`Failed to save: ${dbError.message}`);
    } else {
      setUploadProgress(100);
      toast.success("Video uploaded successfully!");
      resetForm();
      fetchVideos();
    }

    setUploading(false);
  };

  const resetForm = () => {
    setUploadFile(null);
    setTitle("");
    setCategory("video");
    setUploadProgress(0);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  };

  const handleDelete = async (video: PortfolioVideo) => {
    if (!confirm(`Delete "${video.title}"?`)) return;

    await supabase.storage.from("portfolio-videos").remove([video.storage_path]);
    await supabase.from("portfolio_videos").delete().eq("id", video.id);
    toast.success("Deleted.");
    fetchVideos();
  };

  const getPublicUrl = (path: string) => {
    const { data } = supabase.storage.from("portfolio-videos").getPublicUrl(path);
    return data.publicUrl;
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const formatSize = (bytes: number | null) => {
    if (!bytes) return "—";
    if (bytes > 1e9) return `${(bytes / 1e9).toFixed(1)} GB`;
    return `${(bytes / 1e6).toFixed(1)} MB`;
  };

  if (isAdmin === null) {
    return (
      <main className="bg-background min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground font-body">Checking access...</p>
      </main>
    );
  }

  return (
    <main className="bg-background min-h-screen">
      {/* Header */}
      <div className="border-b border-border px-6 py-4 flex items-center justify-between">
        <h1 className="font-display text-foreground text-2xl">ADMIN — VIDEO UPLOAD</h1>
        <div className="flex gap-4">
          <button onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground font-body text-sm transition-colors">
            ← Portfolio
          </button>
          <button onClick={handleLogout} className="text-muted-foreground hover:text-destructive font-body text-sm transition-colors flex items-center gap-1">
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Upload Area */}
        <div className="mb-12">
          <h2 className="font-display text-foreground text-xl mb-6">UPLOAD NEW VIDEO</h2>

          {!uploadFile ? (
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed p-16 text-center cursor-pointer transition-all duration-300 ${
                dragActive
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-muted-foreground"
              }`}
            >
              <Upload className="mx-auto mb-4 text-muted-foreground" size={48} />
              <p className="font-body text-foreground text-lg mb-2">
                Drag & drop your video here
              </p>
              <p className="font-body text-muted-foreground text-sm">
                MP4, WebM, MOV, MKV • Up to 2GB
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_FORMATS}
                onChange={(e) => e.target.files?.[0] && validateAndSetFile(e.target.files[0])}
                className="hidden"
              />
            </div>
          ) : (
            <div className="border border-border p-6 space-y-4">
              {/* Preview */}
              {previewUrl && (
                <video
                  src={previewUrl}
                  controls
                  className="w-full aspect-video bg-muted object-contain"
                />
              )}

              {/* Title & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Video title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-muted border border-border p-3 text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-muted border border-border p-3 text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="video">Video</option>
                  <option value="ppt">PowerPoint</option>
                  <option value="design">Graphic Design</option>
                </select>
              </div>

              <p className="text-muted-foreground font-body text-sm">
                {uploadFile.name} • {formatSize(uploadFile.size)}
              </p>

              {/* Progress Bar */}
              {uploading && (
                <div className="w-full bg-muted h-3 overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="bg-primary text-primary-foreground font-display text-lg py-3 px-8 tracking-wider hover:tracking-[0.15em] transition-all duration-500 glow-accent disabled:opacity-50 flex items-center gap-2"
                >
                  <Upload size={18} />
                  {uploading ? `UPLOADING ${uploadProgress}%` : "UPLOAD"}
                </button>
                <button
                  onClick={resetForm}
                  disabled={uploading}
                  className="border border-border text-foreground font-body py-3 px-6 hover:border-destructive hover:text-destructive transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  <X size={18} /> Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Existing Videos */}
        <div>
          <h2 className="font-display text-foreground text-xl mb-6">UPLOADED VIDEOS ({videos.length})</h2>
          {videos.length === 0 ? (
            <p className="text-muted-foreground font-body">No videos uploaded yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {videos.map((video) => (
                <div key={video.id} className="border border-border bg-card group">
                  <video
                    src={getPublicUrl(video.storage_path)}
                    className="w-full aspect-video object-cover bg-muted"
                    preload="metadata"
                    muted
                  />
                  <div className="p-4 flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-foreground text-lg">{video.title}</h3>
                      <p className="text-muted-foreground font-body text-xs">
                        {video.tag} • {formatSize(video.file_size)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={getPublicUrl(video.storage_path)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Play size={18} />
                      </a>
                      <button
                        onClick={() => handleDelete(video)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default AdminUpload;
