XELATEX ?= xelatex
BUILD_DIR := build
SOURCE := resume-zh_CN.tex
PDF := $(BUILD_DIR)/resume-zh_CN.pdf
PUBLISHED_PDF := ../files/resume-zh_CN.pdf

.PHONY: all pdf zh_CN clean

all: pdf

pdf zh_CN:
	mkdir -p $(BUILD_DIR)
	$(XELATEX) -interaction=nonstopmode -halt-on-error -output-directory=$(BUILD_DIR) $(SOURCE)
	$(XELATEX) -interaction=nonstopmode -halt-on-error -output-directory=$(BUILD_DIR) $(SOURCE)
	cp $(PDF) $(PUBLISHED_PDF)

clean:
	rm -rf $(BUILD_DIR)
