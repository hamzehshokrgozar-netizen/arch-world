"use client";

import { useEffect, useState } from "react";

type Locale = "fa" | "en" | "tr" | "ar";

type SiteContent = {
  hero: {
    title: string;
    description: string;
    primaryButton: string;
    secondaryButton: string;
  };
  featuredCompetitions: {
    title: string;
    enabled: boolean;
  };
  explore: {
    title: string;
    description: string;
  };
  loop: {
    title: string;
    description: string;
  };
  globalNetwork: {
    title: string;
    description: string;
  };
  projects: {
    title: string;
    enabled: boolean;
  };
  ideas: {
    title: string;
    enabled: boolean;
  };
  cta: {
    title: string;
    description: string;
    button: string;
  };
  footer: {
    description: string;
  };
};

const defaultContent: SiteContent = {
  hero: {
    title: "",
    description: "",
    primaryButton: "",
    secondaryButton: "",
  },
  featuredCompetitions: {
    title: "",
    enabled: true,
  },
  explore: {
    title: "",
    description: "",
  },
  loop: {
    title: "",
    description: "",
  },
  globalNetwork: {
    title: "",
    description: "",
  },
  projects: {
    title: "",
    enabled: true,
  },
  ideas: {
    title: "",
    enabled: true,
  },
  cta: {
    title: "",
    description: "",
    button: "",
  },
  footer: {
    description: "",
  },
};

const locales: Locale[] = ["fa", "en", "tr", "ar"];

const localeNames: Record<Locale, string> = {
  fa: "فارسی",
  en: "English",
  tr: "Türkçe",
  ar: "العربية",
};

export default function PageEditor() {
  const [locale, setLocale] = useState<Locale>("fa");
  const [content, setContent] =
    useState<SiteContent>(defaultContent);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadContent(
    selectedLocale: Locale,
    signal: AbortSignal
  ) {
    try {
      const response = await fetch(
        `/api/admin/site-settings?key=home.${selectedLocale}`,
        {
          credentials: "include",
          cache: "no-store",
          signal,
        }
      );

      const data = await response.json();

      if (signal.aborted) return;

      if (!response.ok) {
        throw new Error(
          data?.error || "Failed to load content."
        );
      }

      if (data?.setting?.value) {
        setContent({
          ...defaultContent,
          ...data.setting.value,
          hero: {
            ...defaultContent.hero,
            ...(data.setting.value.hero || {}),
          },
          featuredCompetitions: {
            ...defaultContent.featuredCompetitions,
            ...(data.setting.value.featuredCompetitions || {}),
          },
          explore: {
            ...defaultContent.explore,
            ...(data.setting.value.explore || {}),
          },
          loop: {
            ...defaultContent.loop,
            ...(data.setting.value.loop || {}),
          },
          globalNetwork: {
            ...defaultContent.globalNetwork,
            ...(data.setting.value.globalNetwork || {}),
          },
          projects: {
            ...defaultContent.projects,
            ...(data.setting.value.projects || {}),
          },
          ideas: {
            ...defaultContent.ideas,
            ...(data.setting.value.ideas || {}),
          },
          cta: {
            ...defaultContent.cta,
            ...(data.setting.value.cta || {}),
          },
          footer: {
            ...defaultContent.footer,
            ...(data.setting.value.footer || {}),
          },
        });
      } else {
        setContent(defaultContent);
      }
    } catch (error) {
      if (signal.aborted) return;

      console.error(error);

      setContent(defaultContent);

      setMessage(
        error instanceof Error
          ? error.message
          : "Failed to load content."
      );
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();

    void Promise.resolve().then(() => {
      if (!controller.signal.aborted) {
        return loadContent(locale, controller.signal);
      }
    });

    return () => {
      controller.abort();
    };
  }, [locale]);

  function updateHero(
    field: keyof SiteContent["hero"],
    value: string
  ) {
    setContent((current) => ({
      ...current,
      hero: {
        ...current.hero,
        [field]: value,
      },
    }));
  }

  function updateExplore(
    field: keyof SiteContent["explore"],
    value: string
  ) {
    setContent((current) => ({
      ...current,
      explore: {
        ...current.explore,
        [field]: value,
      },
    }));
  }

  function updateLoop(
    field: keyof SiteContent["loop"],
    value: string
  ) {
    setContent((current) => ({
      ...current,
      loop: {
        ...current.loop,
        [field]: value,
      },
    }));
  }

  function updateGlobalNetwork(
    field: keyof SiteContent["globalNetwork"],
    value: string
  ) {
    setContent((current) => ({
      ...current,
      globalNetwork: {
        ...current.globalNetwork,
        [field]: value,
      },
    }));
  }
  function updateCta(
    field: keyof SiteContent["cta"],
    value: string
  ) {
    setContent((current) => ({
      ...current,
      cta: {
        ...current.cta,
        [field]: value,
      },
    }));
  }

  function updateSection(
    section:
      | "featuredCompetitions"
      | "projects"
      | "ideas",
    field: "title" | "enabled",
    value: string | boolean
  ) {
    setContent((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
  }

  async function saveContent() {
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(
        "/api/admin/site-settings",
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            key: `home.${locale}`,
            value: content,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error || "Failed to save content."
        );
      }

      setMessage("Changes saved successfully.");
    } catch (error) {
      console.error(error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Failed to save content."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="page">
        <div className="container">
          <div className="page-title">
            Loading Page Editor...
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container">

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
            marginBottom: 30,
            flexWrap: "wrap",
          }}
        >
          <div>
            <div className="page-title">
              Page Editor
            </div>

            <p
              style={{
                marginTop: 8,
                color: "var(--text-soft)",
                fontSize: 13,
              }}
            >
              Edit ARCH.WORLD website content without changing code.
            </p>
          </div>

          <button
            type="button"
            onClick={saveContent}
            disabled={saving}
            className="button button-primary"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {message && (
          <div
            style={{
              marginBottom: 24,
              padding: "12px 16px",
              border: "1px solid var(--line)",
              borderRadius: 8,
              fontSize: 13,
            }}
          >
            {message}
          </div>
        )}

        <section
          style={{
            marginBottom: 28,
            padding: 20,
            border: "1px solid var(--line)",
            borderRadius: 10,
          }}
        >
          <h2 style={{ marginBottom: 14 }}>
            Language
          </h2>

          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            {locales.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  if (item !== locale) {
                    setLoading(true);
                    setMessage("");
                    setLocale(item);
                  }
                }}
                style={{
                  padding: "9px 16px",
                  borderRadius: 7,
                  border: "1px solid var(--line)",
                  background:
                    locale === item
                      ? "var(--text-strong)"
                      : "transparent",
                  color:
                    locale === item
                      ? "var(--surface)"
                      : "var(--text-strong)",
                  cursor: "pointer",
                }}
              >
                {localeNames[item]}
              </button>
            ))}
          </div>
        </section>

        <section
          style={{
            marginBottom: 28,
            padding: 24,
            border: "1px solid var(--line)",
            borderRadius: 10,
          }}
        >
          <h2 style={{ marginBottom: 20 }}>
            Hero
          </h2>

          <div style={{ display: "grid", gap: 16 }}>
            <label>
              <div style={{ marginBottom: 7 }}>
                Title
              </div>

              <input
                value={content.hero.title}
                onChange={(event) =>
                  updateHero(
                    "title",
                    event.target.value
                  )
                }
                style={inputStyle}
              />
            </label>

            <label>
              <div style={{ marginBottom: 7 }}>
                Description
              </div>

              <textarea
                value={content.hero.description}
                onChange={(event) =>
                  updateHero(
                    "description",
                    event.target.value
                  )
                }
                rows={4}
                style={textareaStyle}
              />
            </label>

            <label>
              <div style={{ marginBottom: 7 }}>
                Primary Button
              </div>

              <input
                value={content.hero.primaryButton}
                onChange={(event) =>
                  updateHero(
                    "primaryButton",
                    event.target.value
                  )
                }
                style={inputStyle}
              />
            </label>

            <label>
              <div style={{ marginBottom: 7 }}>
                Secondary Button
              </div>

              <input
                value={content.hero.secondaryButton}
                onChange={(event) =>
                  updateHero(
                    "secondaryButton",
                    event.target.value
                  )
                }
                style={inputStyle}
              />
            </label>
          </div>
        </section>

        <EditorSection
          title="Featured Competitions"
          section={content.featuredCompetitions}
          onTitleChange={(value) =>
            updateSection(
              "featuredCompetitions",
              "title",
              value
            )
          }
          onEnabledChange={(value) =>
            updateSection(
              "featuredCompetitions",
              "enabled",
              value
            )
          }
        />

        <EditorSection
          title="Projects"
          section={content.projects}
          onTitleChange={(value) =>
            updateSection(
              "projects",
              "title",
              value
            )
          }
          onEnabledChange={(value) =>
            updateSection(
              "projects",
              "enabled",
              value
            )
          }
        />

        <EditorSection
          title="Ideas"
          section={content.ideas}
          onTitleChange={(value) =>
            updateSection(
              "ideas",
              "title",
              value
            )
          }
          onEnabledChange={(value) =>
            updateSection(
              "ideas",
              "enabled",
              value
            )
          }
        />

        <section
          style={{
            marginBottom: 28,
            padding: 24,
            border: "1px solid var(--line)",
            borderRadius: 10,
          }}
        >
          <h2 style={{ marginBottom: 20 }}>
            Explore
          </h2>

          <div style={{ display: "grid", gap: 16 }}>
            <label>
              <div style={{ marginBottom: 7 }}>
                Title
              </div>

              <input
                value={content.explore.title}
                onChange={(event) =>
                  updateExplore(
                    "title",
                    event.target.value
                  )
                }
                style={inputStyle}
              />
            </label>

            <label>
              <div style={{ marginBottom: 7 }}>
                Description
              </div>

              <textarea
                value={content.explore.description}
                onChange={(event) =>
                  updateExplore(
                    "description",
                    event.target.value
                  )
                }
                rows={4}
                style={textareaStyle}
              />
            </label>
          </div>
        </section>

        <section
          style={{
            marginBottom: 28,
            padding: 24,
            border: "1px solid var(--line)",
            borderRadius: 10,
          }}
        >
          <h2 style={{ marginBottom: 20 }}>
            Loop
          </h2>

          <div style={{ display: "grid", gap: 16 }}>
            <label>
              <div style={{ marginBottom: 7 }}>
                Title
              </div>

              <input
                value={content.loop.title}
                onChange={(event) =>
                  updateLoop(
                    "title",
                    event.target.value
                  )
                }
                style={inputStyle}
              />
            </label>

            <label>
              <div style={{ marginBottom: 7 }}>
                Description
              </div>

              <textarea
                value={content.loop.description}
                onChange={(event) =>
                  updateLoop(
                    "description",
                    event.target.value
                  )
                }
                rows={4}
                style={textareaStyle}
              />
            </label>
          </div>
        </section>

        <section
          style={{
            marginBottom: 28,
            padding: 24,
            border: "1px solid var(--line)",
            borderRadius: 10,
          }}
        >
          <h2 style={{ marginBottom: 20 }}>
            Global Network
          </h2>

          <div style={{ display: "grid", gap: 16 }}>
            <label>
              <div style={{ marginBottom: 7 }}>
                Title
              </div>

              <input
                value={content.globalNetwork.title}
                onChange={(event) =>
                  updateGlobalNetwork(
                    "title",
                    event.target.value
                  )
                }
                style={inputStyle}
              />
            </label>

            <label>
              <div style={{ marginBottom: 7 }}>
                Description
              </div>

              <textarea
                value={content.globalNetwork.description}
                onChange={(event) =>
                  updateGlobalNetwork(
                    "description",
                    event.target.value
                  )
                }
                rows={4}
                style={textareaStyle}
              />
            </label>
          </div>
        </section>
        <section
          style={{
            marginBottom: 28,
            padding: 24,
            border: "1px solid var(--line)",
            borderRadius: 10,
          }}
        >
          <h2 style={{ marginBottom: 20 }}>
            Call To Action
          </h2>

          <div style={{ display: "grid", gap: 16 }}>
            <label>
              <div style={{ marginBottom: 7 }}>
                Title
              </div>

              <input
                value={content.cta.title}
                onChange={(event) =>
                  updateCta(
                    "title",
                    event.target.value
                  )
                }
                style={inputStyle}
              />
            </label>

            <label>
              <div style={{ marginBottom: 7 }}>
                Description
              </div>

              <textarea
                value={content.cta.description}
                onChange={(event) =>
                  updateCta(
                    "description",
                    event.target.value
                  )
                }
                rows={4}
                style={textareaStyle}
              />
            </label>

            <label>
              <div style={{ marginBottom: 7 }}>
                Button
              </div>

              <input
                value={content.cta.button}
                onChange={(event) =>
                  updateCta(
                    "button",
                    event.target.value
                  )
                }
                style={inputStyle}
              />
            </label>
          </div>
        </section>

        <section
          style={{
            marginBottom: 40,
            padding: 24,
            border: "1px solid var(--line)",
            borderRadius: 10,
          }}
        >
          <h2 style={{ marginBottom: 20 }}>
            Footer
          </h2>

          <label>
            <div style={{ marginBottom: 7 }}>
              Description
            </div>

            <textarea
              value={content.footer.description}
              onChange={(event) =>
                setContent((current) => ({
                  ...current,
                  footer: {
                    ...current.footer,
                    description:
                      event.target.value,
                  },
                }))
              }
              rows={4}
              style={textareaStyle}
            />
          </label>
        </section>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            paddingBottom: 60,
          }}
        >
          <button
            type="button"
            onClick={saveContent}
            disabled={saving}
            className="button button-primary"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

      </div>
    </main>
  );
}

function EditorSection({
  title,
  section,
  onTitleChange,
  onEnabledChange,
}: {
  title: string;
  section: {
    title: string;
    enabled: boolean;
  };
  onTitleChange: (value: string) => void;
  onEnabledChange: (value: boolean) => void;
}) {
  return (
    <section
      style={{
        marginBottom: 28,
        padding: 24,
        border: "1px solid var(--line)",
        borderRadius: 10,
      }}
    >
      <h2 style={{ marginBottom: 20 }}>
        {title}
      </h2>

      <div style={{ display: "grid", gap: 16 }}>
        <label>
          <div style={{ marginBottom: 7 }}>
            Section Title
          </div>

          <input
            value={section.title}
            onChange={(event) =>
              onTitleChange(event.target.value)
            }
            style={inputStyle}
          />
        </label>

        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            checked={section.enabled}
            onChange={(event) =>
              onEnabledChange(
                event.target.checked
              )
            }
          />

          <span>Show this section</span>
        </label>
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "11px 13px",
  border: "1px solid var(--line)",
  borderRadius: 7,
  background: "var(--surface)",
  color: "var(--text-strong)",
  fontSize: 14,
  outline: "none",
};

const textareaStyle = {
  ...inputStyle,
  resize: "vertical" as const,
  lineHeight: 1.7,
};
