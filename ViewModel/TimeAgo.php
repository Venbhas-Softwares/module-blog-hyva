<?php
declare(strict_types=1);

namespace Venbhas\BlogHyva\ViewModel;

use Magento\Framework\View\Element\Block\ArgumentInterface;

/**
 * Server-side "time ago" formatting for Hyvä templates (no RequireJS/jQuery).
 */
class TimeAgo implements ArgumentInterface
{
    /**
     * Format datetime as human-readable time ago string.
     */
    public function format(string $datetime): string
    {
        $timestamp = strtotime($datetime);
        if ($timestamp === false) {
            return '';
        }

        $diff = time() - $timestamp;

        if ($diff < 60) {
            return $diff . ' seconds';
        }
        if ($diff < 3600) {
            return (int) floor($diff / 60) . ' minutes';
        }
        if ($diff < 86400) {
            return (int) floor($diff / 3600) . ' hours';
        }
        if ($diff < 2592000) {
            return (int) floor($diff / 86400) . ' days';
        }
        if ($diff < 31536000) {
            return (int) floor($diff / 2592000) . ' months';
        }

        return (int) floor($diff / 31536000) . ' years';
    }
}
