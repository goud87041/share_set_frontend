'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, X, Sparkles } from 'lucide-react';
import {
  fetchPlaceSuggestions,
  getPopularHubs,
  PlaceSuggestion,
} from '@/lib/api/places.api';
import styles from './LocationAutocomplete.module.css';

export interface LocationAutocompleteProps {
  value?: string;
  onChange?: (value: string) => void;
  onSelect?: (place: PlaceSuggestion) => void;
  placeholder?: string;
  icon?: 'pin' | 'navigation';
  className?: string;
  inputClassName?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
}

export const LocationAutocomplete: React.FC<LocationAutocompleteProps> = ({
  value = '',
  onChange,
  onSelect,
  placeholder = 'Search place, landmark, or city...',
  icon = 'pin',
  className = '',
  inputClassName = '',
  disabled = false,
  required = false,
  id,
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  // Sync internal state if external value changes
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Handle outside clicks to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch suggestions with debounce
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setInputValue(text);
    if (onChange) onChange(text);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (!text.trim()) {
      setSuggestions(getPopularHubs());
      setIsOpen(true);
      return;
    }

    if (text.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);
    setIsOpen(true);

    debounceTimer.current = setTimeout(async () => {
      try {
        const results = await fetchPlaceSuggestions(text);
        setSuggestions(results);
      } catch {
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 250);
  };

  const handleFocus = () => {
    if (!inputValue.trim()) {
      setSuggestions(getPopularHubs());
    }
    setIsOpen(true);
  };

  const handleSelectSuggestion = (place: PlaceSuggestion) => {
    setInputValue(place.name);
    if (onChange) onChange(place.name);
    if (onSelect) onSelect(place);
    setIsOpen(false);
    setSelectedIndex(-1);
  };

  const handleClear = () => {
    setInputValue('');
    if (onChange) onChange('');
    setSuggestions(getPopularHubs());
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    } else if (e.key === 'Enter') {
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        e.preventDefault();
        handleSelectSuggestion(suggestions[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className={`${styles.wrapper} ${className}`} ref={containerRef}>
      <div className={styles.inputContainer}>
        <span className={styles.leadingIcon}>
          {icon === 'navigation' ? (
            <Navigation size={16} color="#1E60D5" />
          ) : (
            <MapPin size={16} color="#10B981" />
          )}
        </span>

        <input
          id={id}
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          autoComplete="off"
          className={`${styles.inputField} ${inputClassName}`}
        />

        {isLoading ? (
          <span className={styles.spinner} />
        ) : (
          inputValue && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleClear}
              aria-label="Clear location"
            >
              <X size={14} />
            </button>
          )
        )}
      </div>

      <AnimatePresence>
        {isOpen && (suggestions.length > 0 || isLoading) && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className={styles.dropdown}
          >
            {!inputValue.trim() && (
              <div className={styles.sectionHeader}>
                <Sparkles size={12} color="#1E60D5" />
                Popular Hubs
              </div>
            )}

            {suggestions.map((place, idx) => (
              <button
                key={place.id || `${place.lat}_${place.lng}_${idx}`}
                type="button"
                className={`${styles.suggestionItem} ${
                  selectedIndex === idx ? styles.active : ''
                }`}
                onClick={() => handleSelectSuggestion(place)}
              >
                <div className={styles.suggestionIcon}>
                  <MapPin size={16} />
                </div>
                <div className={styles.suggestionContent}>
                  <span className={styles.suggestionTitle}>{place.name}</span>
                  <span className={styles.suggestionSubtitle}>
                    {place.description || place.city || place.fullAddress}
                  </span>
                </div>
              </button>
            ))}

            {suggestions.length === 0 && !isLoading && inputValue.trim() && (
              <div className={styles.emptyState}>
                No locations found matching &ldquo;{inputValue}&rdquo;.
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
