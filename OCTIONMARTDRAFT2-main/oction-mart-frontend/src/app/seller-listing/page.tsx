'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from "@/context/AuthContext";
import { auctionItemService, AuctionItem, CreateAuctionItemRequest, Auctioneer } from '@/api/services/products';

type CreateItemPayload = Omit<CreateAuctionItemRequest, 'images'> & {
  image?: File | null;
  category: string; // Add the missing category field to the form payload
};

export default function SellerListingsPage() {
  const { isAuthenticated, user, isLoading } = useAuth();

  const [items, setItems] = useState<AuctionItem[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [auctioneers, setAuctioneers] = useState<Auctioneer[]>([]);
  const [loadingAuctioneers, setLoadingAuctioneers] = useState(true);
  const [selectedAuctioneer, setSelectedAuctioneer] = useState('');

  const [form, setForm] = useState<CreateItemPayload>({
    title: '',
    description: '',
    start_price: 0,
    category: '', // Initialize the new category field
    image: undefined,
  });

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const el = document.createElement('div');
    el.innerHTML = `
      <div style="
        position: fixed; top: 20px; right: 20px; z-index: 9999;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: #fff; padding: 12px 14px; border-radius: 10px; box-shadow: 0 10px 25px rgba(0,0,0,.15);
        transform: translateX(140%); transition: transform .3s ease; font-family: Inter, system-ui, sans-serif;
      ">
        ${message}
      </div>
    `;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      (el.firstElementChild as HTMLElement).style.transform = 'translateX(0)';
    });
    setTimeout(() => {
      (el.firstElementChild as HTMLElement).style.transform = 'translateX(140%)';
      setTimeout(() => document.body.removeChild(el), 300);
    }, 2600);
  };

  const fetchItems = async () => {
    try {
      setLoadingList(true);
      setError(null);
      const res = await auctionItemService.getAuctionItems({});
      if (res && Array.isArray(res.items)) {
        setItems(res.items);
      } else {
        setItems([]);
        console.error('API response is not in the expected format:', res);
      }
    } catch (err: any) {
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        'Failed to load items.';
      setError(msg);
      showToast(msg, 'error');
      setItems([]);
    } finally {
      setLoadingList(false);
    }
  };

  const fetchAuctioneers = async () => {
    try {
      setLoadingAuctioneers(true);
      const auctioneersList = await auctionItemService.getApprovedAuctioneers();
      setAuctioneers(auctioneersList);
      if (auctioneersList.length > 0) {
        setSelectedAuctioneer(auctioneersList[0].id);
      }
    } catch (err: any) {
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        'Failed to load auctioneers.';
      showToast(msg, 'error');
    } finally {
      setLoadingAuctioneers(false);
    }
  };

  useEffect(() => {
    if (!isLoading && isAuthenticated && user?.user_type === 'seller') {
      fetchItems();
      fetchAuctioneers();
    }
  }, [isAuthenticated, user, isLoading]);

  const handleChange = (field: keyof CreateItemPayload, value: string | File | number | null) => {
    setForm((prev) => ({ ...prev, [field]: value as any }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    handleChange('image', file);
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
  };

  const clearForm = () => {
    setForm({
      title: '',
      description: '',
      start_price: 0,
      category: '',
      image: undefined,
    });
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (auctioneers.length > 0) {
      setSelectedAuctioneer(auctioneers[0].id);
    } else {
      setSelectedAuctioneer('');
    }
  };

  const createItem = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title.trim()) {
      showToast('Title is required.', 'error');
      return;
    }
    if (!form.description.trim()) {
      showToast('Description is required.', 'error');
      return;
    }
    if (!form.category.trim()) {
      showToast('Category is required.', 'error');
      return;
    }
    if (form.start_price <= 0) {
      showToast('Start price must be greater than 0.', 'error');
      return;
    }
    if (!selectedAuctioneer) {
      showToast('Please select an auctioneer.', 'error');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const payload: CreateAuctionItemRequest = {
        title: form.title,
        description: form.description,
        category: form.category, // Added category to the payload
        start_price: form.start_price,
        images: form.image ? [form.image] : [],
        assignedAuctioneer: selectedAuctioneer,
      };

      const res = await auctionItemService.createAuctionItem(payload);

      setItems((prev) => [res, ...prev]);
      showToast('Item submitted for review ✔');
      clearForm();
    } catch (err: any) {
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        'Failed to submit item.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  // Conditional rendering based on authentication and role
  if (isLoading) {
    return (
      <div style={containerStyle}>
        <div style={messageBoxStyle}>
          <h2 style={{ margin: 0 }}>Loading...</h2>
          <p style={{ marginTop: 10 }}>Checking your permissions.</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div style={containerStyle}>
        <div style={messageBoxStyle}>
          <h2 style={{ margin: 0 }}>Log in to sell your items</h2>
          <p style={{ marginTop: 10 }}>This page is only accessible for logged-in users.</p>
        </div>
      </div>
    );
  }

  if (user?.user_type !== 'seller') {
    return (
      <div style={containerStyle}>
        <div style={messageBoxStyle}>
          <h2 style={{ margin: 0 }}>Access Denied</h2>
          <p style={{ marginTop: 10 }}>This page is only accessible for sellers.</p>
        </div>
      </div>
    );
  }

  // Render full page content for authenticated sellers
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #132a3a 0%, #1e3647 100%)',
        color: 'white',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 20px' }}>
        <header style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>Seller – Auction Items</h1>
          <span
            style={{
              padding: '4px 10px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.12)',
              fontSize: 12,
            }}
          >
            Submit items for auctioneer review
          </span>
        </header>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 20,
            alignItems: 'start',
          }}
        >
          <form
            onSubmit={createItem}
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 16,
              padding: 20,
              boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
            }}
          >
            <h2 style={{ marginTop: 0, marginBottom: 16, fontSize: 20, fontWeight: 700 }}>
              New Auction Item
            </h2>

            {error && (
              <div
                style={{
                  background: 'rgba(239,68,68,.15)',
                  border: '1px solid rgba(239,68,68,.35)',
                  color: '#fecaca',
                  padding: '8px 10px',
                  borderRadius: 10,
                  marginBottom: 12,
                  fontSize: 14,
                }}
              >
                {error}
              </div>
            )}

            <div style={{ display: 'grid', gap: 12 }}>
              <div>
                <label
                  htmlFor="title"
                  style={{ display: 'block', fontSize: 13, marginBottom: 6, opacity: 0.9 }}
                >
                  Title
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="e.g., 1960s Vintage Wristwatch"
                  value={form.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  required
                  style={inputStyle}
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  style={{ display: 'block', fontSize: 13, marginBottom: 6, opacity: 0.9 }}
                >
                  Description
                </label>
                <textarea
                  id="description"
                  placeholder="Describe your item in detail…"
                  value={form.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              

              <div>
                <label
                  htmlFor="start_price"
                  style={{ display: 'block', fontSize: 13, marginBottom: 6, opacity: 0.9 }}
                >
                  Start Price
                </label>
                <input
                  id="start_price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="e.g., 99.99"
                  value={form.start_price}
                  onChange={(e) => handleChange('start_price', Number(e.target.value))}
                  required
                  style={inputStyle}
                />
              </div>

              <div>
                <label
                  htmlFor="auctioneer"
                  style={{ display: 'block', fontSize: 13, marginBottom: 6, opacity: 0.9 }}
                >
                  Assign to Auctioneer
                </label>
                {loadingAuctioneers ? (
                  <div style={{...inputStyle, padding: '10px 12px', opacity: 0.7}}>Loading auctioneers...</div>
                ) : auctioneers.length === 0 ? (
                  <div style={{...inputStyle, padding: '10px 12px', opacity: 0.7}}>No auctioneers available</div>
                ) : (
                  <select
                    id="auctioneer"
                    value={selectedAuctioneer}
                    onChange={(e) => setSelectedAuctioneer(e.target.value)}
                    required
                    style={{
                      ...inputStyle,
                      appearance: 'none',
                      padding: '10px 12px',
                      cursor: 'pointer'
                    }}
                  >
                    {auctioneers.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div>
                <label
                  htmlFor="image"
                  style={{ display: 'block', fontSize: 13, marginBottom: 6, opacity: 0.9 }}
                >
                  Image (optional)
                </label>
                <input
                  id="image"
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  style={{
                    ...inputStyle,
                    padding: 10,
                  }}
                />
                <div style={{ fontSize: 12, opacity: 0.8, marginTop: 6 }}>
                  Accepted: JPG, PNG. Max ~5MB (server-config dependent).
                </div>
              </div>

              {previewUrl && (
                <div style={{ marginTop: 6 }}>
                  <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 6 }}>Preview</div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt="preview"
                    style={{
                      width: '100%',
                      maxHeight: 240,
                      objectFit: 'cover',
                      borderRadius: 12,
                      border: '1px solid rgba(255,255,255,0.18)',
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder.png';
                    }}
                  />
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button
                type="submit"
                disabled={submitting || loadingAuctioneers || auctioneers.length === 0}
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: 'none',
                  cursor: submitting || loadingAuctioneers || auctioneers.length === 0 ? 'not-allowed' : 'pointer',
                  background:
                    'linear-gradient(90deg, rgba(16,185,129,1) 0%, rgba(52,211,153,1) 100%)',
                  color: '#032320',
                  fontWeight: 700,
                }}
              >
                {submitting ? 'Submitting…' : 'Submit for Review'}
              </button>

              <button
                type="button"
                onClick={clearForm}
                disabled={submitting}
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.35)',
                  background: 'transparent',
                  color: 'white',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                }}
              >
                Clear
              </button>
            </div>
          </form>

          <div
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 16,
              padding: 20,
              minHeight: 200,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>My Listings</h2>
              <button
                onClick={fetchItems}
                disabled={loadingList}
                style={{
                  padding: '6px 10px',
                  borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.25)',
                  background: 'transparent',
                  color: 'white',
                  cursor: loadingList ? 'not-allowed' : 'pointer',
                  fontSize: 12,
                }}
              >
                {loadingList ? 'Refreshing…' : 'Refresh'}
              </button>
            </div>

            {loadingList ? (
              <div style={{ opacity: 0.8 }}>Loading your items…</div>
            ) : items.length === 0 ? (
              <div style={{ opacity: 0.8 }}>No items yet. Create your first listing!</div>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
                {items.map((it) => (
                  <li
                    key={it.id}
                    style={{
                      display: 'grid',
                      gap: 12,
                      gridTemplateColumns: '100px 1fr',
                      alignItems: 'center',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: 12,
                      padding: 12,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={it.images[0] || '/placeholder.png'}
                      alt={it.title}
                      style={{
                        width: 100,
                        height: 80,
                        objectFit: 'cover',
                        borderRadius: 8,
                        border: '1px solid rgba(255,255,255,0.15)',
                      }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/placeholder.png';
                      }}
                    />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <strong style={{ fontSize: 16 }}>{it.title}</strong>
                        <StatusPill status={it.status} />
                      </div>
                      <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>
                        Start price: <b>${Number(it.start_price).toFixed(2)}</b>
                      </div>
                      <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>
                        Created: {new Date(it.submittedDate).toLocaleString()}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: 'pending' | 'approved' | 'rejected' }) {
  const map: Record<typeof status, { label: string; bg: string; text: string; border: string }> = {
    pending: {
      label: 'Pending',
      bg: 'rgba(251,191,36,.18)',
      text: '#fcd34d',
      border: 'rgba(251,191,36,.45)',
    },
    approved: {
      label: 'Approved',
      bg: 'rgba(16,185,129,.18)',
      text: '#34d399',
      border: 'rgba(16,185,129,.45)',
    },
    rejected: {
      label: 'Rejected',
      bg: 'rgba(239,68,68,.18)',
      text: '#f87171',
      border: 'rgba(239,68,68,.45)',
    },
  };

  const s = map[status];
  return (
    <span
      style={{
        fontSize: 11,
        padding: '4px 8px',
        borderRadius: 999,
        background: s.bg,
        color: s.text,
        border: `1px solid ${s.border}`,
        fontWeight: 700,
        letterSpacing: 0.2,
      }}
    >
      {s.label}
    </span>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.25)',
  background: 'rgba(255,255,255,0.08)',
  color: 'white',
  padding: '10px 12px',
  outline: 'none',
  fontSize: 14,
};

const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #132a3a 0%, #1e3647 100%)',
  color: 'white',
  fontFamily: 'Inter, system-ui, sans-serif',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const messageBoxStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '2rem',
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: 16,
  boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
};
